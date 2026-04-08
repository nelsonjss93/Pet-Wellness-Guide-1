export type PetType = "Perro" | "Gato" | "Otro";
export type Duration = "Empezó hoy" | "Hace unos días" | "Más de una semana";
export type Appetite = "Sí, con normalidad" | "Menos de lo habitual" | "No come nada";
export type RiskLevel = "Bajo" | "Medio" | "Alto";

export interface ConsultationData {
  petName: string;
  petType: PetType;
  customPetType?: string;
  breed?: string;
  description: string;
  duration?: Duration;
  appetite?: Appetite;
  followUpAnswer?: string;
}

export interface RecommendedProduct {
  name: string;
  category: string;
  reason: string;
  where: string;
}

export interface Diagnosis {
  category: string;
  causes: string[];
  riskLevel: RiskLevel;
  explanation: string;
  actionableSteps: string[];
  mediumTermPlan?: string[];
  recommendedProducts?: RecommendedProduct[];
  watchFor: string[];
  vetGuidance: string;
}

export function evaluateSymptoms(data: ConsultationData): Diagnosis {
  const text = data.description.toLowerCase();
  const petLabel =
    data.petType === "Perro" ? "perro"
    : data.petType === "Gato" ? "gato"
    : (data.customPetType?.toLowerCase() || "mascota");

  let riskLevel: RiskLevel = "Medio";
  if (data.appetite === "Sí, con normalidad" && data.duration === "Empezó hoy") {
    riskLevel = "Bajo";
  } else if (data.appetite === "No come nada" || data.duration === "Más de una semana") {
    riskLevel = "Alto";
  }

  const hasSkin = ["rascar", "rasca", "picazón", "piel", "pelo", "pelaje", "morder", "lamer", "rojez", "scratch", "itch", "skin", "fur", "hair"].some(k => text.includes(k));
  const hasDigestive = ["vomit", "arcada", "estómago", "come", "diarrea", "heces", "stomach", "eat", "diarrhea", "poop"].some(k => text.includes(k));
  const hasMobility = ["cojea", "camina", "pata", "saltar", "rígido", "lento", "limp", "walk", "leg", "paw", "jump"].some(k => text.includes(k));
  const hasRespiratory = ["tos", "tose", "estornuda", "respira", "nariz", "jadea", "cough", "sneeze", "breath", "nose"].some(k => text.includes(k));

  if (hasSkin) {
    return {
      category: "Piel y pelaje",
      causes: [
        "Alergias ambientales o alimentarias",
        "Pulgas, garrapatas u otros parásitos",
        "Infección bacteriana o por hongos en la piel"
      ],
      riskLevel,
      explanation: `Según lo que nos contaste, ${data.petName} parece tener irritación en la piel. Es muy común en los ${petLabel}s y suele deberse a alérgenos del entorno o parásitos.`,
      actionableSteps: [
        "Separa el pelaje con cuidado para buscar enrojecimiento, costras o pequeños puntos negros (excremento de pulgas).",
        "Limpia sus patas con un paño húmedo al entrar de la calle para eliminar polen o irritantes.",
        "Si necesita un baño, considera usar un champú de avena para mascotas; evita bañarlo demasiado seguido."
      ],
      watchFor: [
        "Pérdida de pelo en parches",
        "Piel en carne viva o sangrando",
        "Rascado intenso que no le deja dormir"
      ],
      vetGuidance: "Si el rascado llega a lastimar la piel, notas un olor desagradable o no mejora en unos días, es momento de visitar al veterinario. Puede necesitar medicación para cortar el ciclo de picazón."
    };
  }

  if (hasDigestive) {
    return {
      category: "Sistema digestivo",
      causes: [
        "Comió algo que no debía",
        "Cambio repentino de alimento o premios",
        "Infección gastrointestinal leve"
      ],
      riskLevel,
      explanation: `Parece que ${data.petName} tiene el estómago revuelto. Los problemas digestivos leves ocurren cuando un ${petLabel} come algo inusual o pasa por un momento de estrés.`,
      actionableSteps: [
        "Asegúrate de que tenga acceso a agua fresca y limpia en todo momento para evitar la deshidratación.",
        "Considera ofrecerle una dieta blanda (como pollo hervido sin sal y arroz blanco) en la próxima comida.",
        "Deja que descanse en un lugar tranquilo y cómodo."
      ],
      watchFor: [
        "Episodios repetidos de vómito en pocas horas",
        "Letargo o debilidad extrema",
        "Sangre en el vómito o en las heces"
      ],
      vetGuidance: "Es necesario ir al veterinario si los síntomas persisten más de 24 horas, si no puede retener agua o si se nota inusualmente débil y sin reacción."
    };
  }

  if (hasMobility) {
    return {
      category: "Movilidad y articulaciones",
      causes: [
        "Distensión muscular o esguince de tejido blando",
        "Artritis o inflamación articular",
        "Una espina, burra u herida leve en la almohadilla"
      ],
      riskLevel,
      explanation: `${data.petName} parece tener dificultades para moverse con comodidad. Al igual que nosotros, los ${petLabel}s pueden sobreesforzarse o pisar algo punzante.`,
      actionableSteps: [
        "Revisa con cuidado sus patas y entre los dedos en busca de espinas, cortes o suciedad.",
        "Limita su actividad uno o dos días. Mantén los paseos cortos y evita que salte.",
        "Proporciona una cama suave y accesible para que descanse bien."
      ],
      watchFor: [
        "Hinchazón alrededor de una articulación o pata",
        "Negarse completamente a apoyar la extremidad",
        "Llorar o encogerse al tocar suavemente la zona"
      ],
      vetGuidance: "Si no apoya nada el miembro, o si la cojera no mejora después de 24 a 48 horas de reposo, un veterinario debe examinarlo y posiblemente tomar radiografías."
    };
  }

  if (hasRespiratory) {
    return {
      category: "Sistema respiratorio",
      causes: [
        "Infección respiratoria leve",
        "Irritantes ambientales (polvo, humo, aromas fuertes)",
        "Alergias estacionales"
      ],
      riskLevel,
      explanation: `Notamos que mencionaste síntomas respiratorios. Esto puede ocurrir si ${data.petName} inhaló algo irritante o si contrajo un resfriado leve.`,
      actionableSteps: [
        "Mantén el aire de tu hogar limpio. Evita usar perfumes fuertes, ambientadores o fumar en casa.",
        "Limpia cualquier secreción de la nariz o los ojos con un paño húmedo y tibio.",
        "Asegúrate de que descanse en un área ventilada y cómoda."
      ],
      watchFor: [
        "Dificultad para respirar o respiración muy acelerada",
        "Encías o lengua azuladas o pálidas",
        "Secreción espesa y de color extraño por la nariz"
      ],
      vetGuidance: "Las dificultades respiratorias siempre deben tomarse en serio. Si parece que le cuesta respirar, jadea en reposo o tose sin parar, acude al veterinario de inmediato."
    };
  }

  return {
    category: "Bienestar general",
    causes: [
      "Estrés leve o cambio en el entorno",
      "Malestar pasajero",
      "Fluctuación conductual normal"
    ],
    riskLevel,
    explanation: `Según tu descripción, los síntomas de ${data.petName} parecen generales. A veces un ${petLabel} puede sentirse un poco decaído por pequeños cambios en su rutina o por algún malestar pasajero.`,
    actionableSteps: [
      "Obsérvalo de cerca durante las próximas 24 horas.",
      "Asegúrate de que descanse en un lugar cálido, tranquilo y cómodo.",
      "Ofrécele su premio favorito para ver si muestra interés."
    ],
    watchFor: [
      "Cualquier síntoma nuevo que aparezca",
      "Una caída repentina en sus niveles de energía",
      "Rechazo total a comer o beber durante 24 horas"
    ],
    vetGuidance: `Confía en tu instinto. Tú conoces a ${data.petName} mejor que nadie. Si sigue sin estar bien o aparece algún síntoma nuevo concreto, siempre es más seguro consultar con el veterinario.`
  };
}
