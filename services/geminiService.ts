import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ProposalData, UserInput } from "../types";



export const generateSolarProposal = async (input: UserInput): Promise<ProposalData> => {
  if (!process.env.API_KEY) {
    throw new Error("Gemini API Key is not set. Please add GEMINI_API_KEY to your environment variables.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const modelId = "gemini-3-flash-preview";
  
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      totalCost: { type: Type.NUMBER, description: "Total project cost before subsidy in local currency (approx 50k-60k per kW)" },
      subsidy: { type: Type.NUMBER, description: "Government subsidy amount if applicable" },
      netCost: { type: Type.NUMBER, description: "Final cost to customer" },
      annualSavings: { type: Type.NUMBER, description: "Estimated annual savings on electricity bill" },
      lifetimeSavings: { type: Type.NUMBER, description: "Savings over 25 years" },
      paybackPeriod: { type: Type.NUMBER, description: "Years to recover investment (decimal allowed)" },
      roi: { type: Type.NUMBER, description: "Return on investment percentage" },
      monthlyGeneration: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            month: { type: Type.STRING },
            production: { type: Type.NUMBER, description: "Energy generation in kWh" }
          }
        }
      },
      co2Offset: { type: Type.NUMBER, description: "Lifetime CO2 offset in Metric Tons" },
      treesPlanted: { type: Type.NUMBER, description: "Equivalent trees planted" },
      coalAvoided: { type: Type.NUMBER, description: "Coal burn avoided in Metric Tons" },
      panelBrand: { type: Type.STRING, description: "Recommended top tier panel brand available in region" },
      inverterBrand: { type: Type.STRING, description: "Recommended inverter brand" },
      structureMaterial: { type: Type.STRING, description: "Material type e.g. Hot Dip Galvanized" }
    },
    required: ["totalCost", "subsidy", "netCost", "annualSavings", "lifetimeSavings", "paybackPeriod", "roi", "monthlyGeneration", "co2Offset", "treesPlanted", "coalAvoided", "panelBrand", "inverterBrand"]
  };

  const prompt = `
    Generate a detailed solar proposal calculation for a client named ${input.clientName} in ${input.district}, ${input.state}.
    Contact: ${input.email}, ${input.phone}.
    Current monthly bill: ${input.monthlyBill}.
    Proposed System Capacity: ${input.capacity} kW.
    Roof Area Available: ${input.roofArea || 'Standard'} sqft.
    
    Assume standard solar irradiance for the location.
    The system is On-Grid.
    Currency: Local currency (e.g., INR if location implies India, USD otherwise).
    Provide realistic monthly generation data for 12 months.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        systemInstruction: "You are an expert solar engineer at OkSolar Consultancy (oksolar.in). You provide accurate, optimistic but realistic financial projections for solar installations.",
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No data received from AI");

    const data = JSON.parse(jsonText);
    const dateStr = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

    // Map AI response to internal data structure
    const proposal: ProposalData = {
      clientName: input.clientName,
      address: input.address || `${input.district}, ${input.state}`,
      systemSize: input.capacity,
      proposalDate: dateStr,
      totalCost: data.totalCost,
      subsidy: data.subsidy,
      netCost: data.netCost,
      annualSavings: data.annualSavings,
      lifetimeSavings: data.lifetimeSavings,
      paybackPeriod: data.paybackPeriod,
      roi: data.roi,
      monthlyGeneration: data.monthlyGeneration,
      co2Offset: data.co2Offset,
      treesPlanted: data.treesPlanted,
      coalAvoided: data.coalAvoided,
      panels: {
        name: "Monocrystalline Perc/TopCon",
        make: data.panelBrand || "Adani/Waaree",
        quantity: Math.ceil((input.capacity * 1000) / 550), // Assuming 550W panels
        status: "Tier 1"
      },
      inverter: {
        name: `Grid Tied Inverter ${input.capacity}kW`,
        make: data.inverterBrand || "Sungrow/Growatt",
        quantity: 1,
        status: "On Track"
      },
      structure: {
        name: "Elevated Structure",
        make: data.structureMaterial || "Galvanized",
        quantity: 1,
        status: "In Stock"
      }
    };

    return proposal;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};