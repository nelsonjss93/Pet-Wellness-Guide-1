export type PetType = "Dog" | "Cat";
export type Duration = "Just started today" | "A few days" | "More than a week";
export type Appetite = "Yes, normally" | "Less than usual" | "Not at all";
export type RiskLevel = "Low" | "Medium" | "High";

export interface ConsultationData {
  petName: string;
  petType: PetType;
  description: string;
  duration?: Duration;
  appetite?: Appetite;
}

export interface Diagnosis {
  category: string;
  causes: string[];
  riskLevel: RiskLevel;
  explanation: string;
  actionableSteps: string[];
  watchFor: string[];
  vetGuidance: string;
}

export function evaluateSymptoms(data: ConsultationData): Diagnosis {
  const text = data.description.toLowerCase();
  
  // Determine risk level based on follow up questions
  let riskLevel: RiskLevel = "Medium";
  if (data.appetite === "Yes, normally" && data.duration === "Just started today") {
    riskLevel = "Low";
  } else if (data.appetite === "Not at all" || data.duration === "More than a week") {
    riskLevel = "High";
  }

  // Keyword matching
  const hasSkin = ["scratch", "itch", "skin", "fur", "hair", "bite", "chew", "lick", "redness"].some(k => text.includes(k));
  const hasDigestive = ["vomit", "throw up", "stomach", "eat", "diarrhea", "poop", "puke"].some(k => text.includes(k));
  const hasMobility = ["limp", "walk", "leg", "paw", "jump", "stiff", "slow"].some(k => text.includes(k));
  const hasRespiratory = ["cough", "sneeze", "breath", "nose", "pant", "wheeze"].some(k => text.includes(k));

  if (hasSkin) {
    return {
      category: "Skin & Coat",
      causes: [
        "Environmental or food allergies",
        "Fleas, ticks, or other parasites",
        "Bacterial or yeast skin infection"
      ],
      riskLevel,
      explanation: `Based on what you told us, ${data.petName} seems to be experiencing skin irritation. This is very common in ${data.petType.toLowerCase()}s and is usually caused by allergens in the environment or pests.`,
      actionableSteps: [
        "Gently part the fur to check for redness, scabs, or tiny black specks (flea dirt).",
        "Wipe their paws with a damp cloth after coming inside to remove pollen or irritants.",
        "Consider an oatmeal-based pet shampoo if they need a bath, but avoid over-bathing."
      ],
      watchFor: [
        "Hair loss in patches",
        "Raw, bleeding skin or 'hot spots'",
        "Intense, non-stop scratching that keeps them awake"
      ],
      vetGuidance: "If the scratching breaks the skin, if you notice an unpleasant smell, or if it doesn't improve after a few days, it's time for a vet visit. They may need prescribed medication to break the itch cycle."
    };
  }

  if (hasDigestive) {
    return {
      category: "Digestive System",
      causes: [
        "Dietary indiscretion (ate something they shouldn't have)",
        "Sudden change in food or treats",
        "Mild gastrointestinal infection"
      ],
      riskLevel,
      explanation: `It sounds like ${data.petName}'s tummy is upset. Mild digestive issues happen occasionally when a ${data.petType.toLowerCase()} eats something unusual or experiences stress.`,
      actionableSteps: [
        "Ensure they have access to fresh, clean water to prevent dehydration.",
        "Consider a bland diet (like boiled plain chicken and white rice) for the next meal or two.",
        "Allow them to rest in a quiet, comfortable space."
      ],
      watchFor: [
        "Repeated episodes of vomiting within a few hours",
        "Lethargy or extreme weakness",
        "Blood in vomit or stool"
      ],
      vetGuidance: "A vet visit is necessary if the symptoms continue for more than 24 hours, if they can't keep water down, or if they seem unusually weak and unresponsive."
    };
  }

  if (hasMobility) {
    return {
      category: "Mobility & Joints",
      causes: [
        "Muscle strain or soft tissue sprain",
        "Arthritis or joint inflammation",
        "A thorn, burr, or minor paw pad injury"
      ],
      riskLevel,
      explanation: `${data.petName} seems to be having trouble moving comfortably. Just like us, ${data.petType.toLowerCase()}s can overexert themselves or step on something sharp.`,
      actionableSteps: [
        "Carefully inspect their paws and between their toes for any thorns, cuts, or debris.",
        "Restrict their activity for a day or two. Keep walks short and avoid jumping.",
        "Provide a soft, supportive bed in an easily accessible area."
      ],
      watchFor: [
        "Swelling around a specific joint or paw",
        "Refusal to put any weight on the limb",
        "Crying or flinching when the area is gently touched"
      ],
      vetGuidance: "If they won't put any weight on the leg at all, or if the limp doesn't improve after 24-48 hours of rest, a vet should examine them and possibly take x-rays."
    };
  }

  if (hasRespiratory) {
    return {
      category: "Respiratory",
      causes: [
        "Mild upper respiratory infection",
        "Environmental irritants (dust, smoke, strong scents)",
        "Seasonal allergies"
      ],
      riskLevel,
      explanation: `We noticed you mentioned respiratory signs. This can happen if ${data.petName} inhaled something irritating, or they might have caught a mild 'cold'.`,
      actionableSteps: [
        "Keep the air in your home clean. Avoid using strong perfumes, air fresheners, or smoking indoors.",
        "Wipe any discharge from their nose or eyes with a warm, damp cloth.",
        "Ensure they are resting in a well-ventilated, comfortable area."
      ],
      watchFor: [
        "Difficulty breathing or very rapid breathing",
        "Blue or pale gums/tongue",
        "Thick, discolored discharge from the nose"
      ],
      vetGuidance: "Breathing difficulties should always be taken seriously. If they seem to be struggling for air, panting excessively while resting, or coughing continuously, please see a vet right away."
    };
  }

  // Default fallback
  return {
    category: "General Wellness",
    causes: [
        "Mild stress or environmental change",
        "Minor passing illness",
        "Normal behavioral fluctuation"
    ],
    riskLevel,
    explanation: `Based on your description, ${data.petName}'s symptoms seem generalized. Sometimes a ${data.petType.toLowerCase()} can feel a bit under the weather due to minor changes in routine or passing bugs.`,
    actionableSteps: [
        "Keep a close eye on their behavior over the next 24 hours.",
        "Make sure they are resting comfortably in a warm, quiet spot.",
        "Offer their favorite high-value treat to see if it sparks interest."
    ],
    watchFor: [
        "Any new symptoms developing",
        "A sudden decrease in energy levels",
        "Complete refusal to eat or drink for 24 hours"
    ],
    vetGuidance: "Trust your instincts. You know ${data.petName} best. If they continue to seem 'off' or if any specific new symptoms appear, it's always safest to consult your veterinarian."
  };
}
