import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { message, petData, healthData, vaccineData } = await request.json();

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      // Resposta inteligente sem API
      return NextResponse.json({
        response: generateSmartResponse(message, petData, healthData, vaccineData),
      });
    }

    // Construir contexto rico para o assistente
    const context = buildContext(petData, healthData, vaccineData);

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: `Você é um assistente veterinário especializado e prestativo. Você tem acesso aos dados do pet do usuário e deve fornecer respostas práticas, funcionais e personalizadas baseadas nesses dados.

DADOS DO PET:
${context}

DIRETRIZES:
- Seja específico e prático nas suas respostas
- Use os dados do pet para personalizar suas recomendações
- Se houver pendências de saúde ou vacinas, mencione-as
- Forneça orientações claras e acionáveis
- Se for uma emergência, sempre recomende buscar um veterinário imediatamente
- Seja empático e acolhedor
- Use emojis moderadamente para tornar a conversa mais amigável`,
          },
          {
            role: 'user',
            content: message,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    const data = await response.json();
    const assistantResponse = data.choices[0]?.message?.content || 'Desculpe, não consegui processar sua pergunta.';

    return NextResponse.json({ response: assistantResponse });
  } catch (error) {
    console.error('Erro no assistente:', error);
    return NextResponse.json({
      response: 'Desculpe, ocorreu um erro. Tente novamente em alguns instantes.',
    });
  }
}

function buildContext(petData: any, healthData: any, vaccineData: any): string {
  let context = '';

  if (petData && petData.length > 0) {
    context += 'PETS DO USUÁRIO:\n';
    petData.forEach((pet: any) => {
      const age = calculateAge(pet.birthDate);
      context += `- ${pet.name} (${pet.species}, ${pet.breed}, ${age}, ${pet.weight}kg, Nível ${pet.level})\n`;
    });
  }

  if (healthData && healthData.length > 0) {
    context += '\nREGISTROS DE SAÚDE RECENTES:\n';
    healthData.slice(0, 5).forEach((record: any) => {
      context += `- ${record.title} (${record.date}${record.isResolved ? ' - Resolvido' : ' - Em andamento'})\n`;
    });
  }

  if (vaccineData && vaccineData.length > 0) {
    const pending = vaccineData.filter((v: any) => v.status === 'pending');
    if (pending.length > 0) {
      context += '\nVACINAS PENDENTES:\n';
      pending.forEach((vaccine: any) => {
        context += `- ${vaccine.name} (prevista para ${vaccine.nextDate || 'data não definida'})\n`;
      });
    }
  }

  return context || 'Nenhum dado disponível ainda.';
}

function calculateAge(birthDate: string): string {
  const birth = new Date(birthDate);
  const now = new Date();
  const years = now.getFullYear() - birth.getFullYear();
  const months = now.getMonth() - birth.getMonth();

  if (years === 0) {
    return `${months} meses`;
  } else if (months < 0) {
    return `${years - 1} anos e ${12 + months} meses`;
  } else {
    return `${years} anos`;
  }
}

function generateSmartResponse(message: string, petData: any, healthData: any, vaccineData: any): string {
  const lowerMessage = message.toLowerCase();

  // Respostas baseadas em contexto
  if (lowerMessage.includes('vacina') || lowerMessage.includes('vacinação')) {
    if (vaccineData && vaccineData.length > 0) {
      const pending = vaccineData.filter((v: any) => v.status === 'pending');
      if (pending.length > 0) {
        return `🐾 Você tem ${pending.length} vacina(s) pendente(s)! As principais vacinas para manter em dia são: V10/V8 (anual), antirrábica (anual) e gripe canina. Recomendo agendar com seu veterinário o quanto antes para manter a proteção do seu pet em dia.`;
      }
    }
    return '🐾 As vacinas essenciais para cães incluem: V10/V8 (polivalente), antirrábica e gripe canina. Para gatos: V4/V5 (polivalente) e antirrábica. O ideal é seguir o calendário recomendado pelo veterinário, geralmente com reforços anuais.';
  }

  if (lowerMessage.includes('alimentação') || lowerMessage.includes('comida') || lowerMessage.includes('ração')) {
    if (petData && petData.length > 0) {
      const pet = petData[0];
      return `🐾 Para ${pet.name} (${pet.weight}kg), recomendo uma ração de qualidade premium adequada para ${pet.species === 'dog' ? 'cães' : 'gatos'}. A quantidade diária varia, mas geralmente é cerca de 2-3% do peso corporal dividido em 2-3 refeições. Sempre deixe água fresca disponível e evite dar comida humana, especialmente chocolate, cebola e uva.`;
    }
    return '🐾 A alimentação ideal varia conforme idade, peso e raça. Recomendo ração premium de qualidade, dividida em 2-3 refeições diárias. Evite dar comida humana, especialmente chocolate, cebola, alho e uva que são tóxicos para pets.';
  }

  if (lowerMessage.includes('banho') || lowerMessage.includes('higiene') || lowerMessage.includes('tosa')) {
    return '🐾 A frequência de banho ideal é a cada 7-15 dias para cães, usando produtos específicos para pets. Gatos geralmente não precisam de banhos frequentes. A tosa deve ser feita a cada 1-2 meses dependendo da raça. Não esqueça de escovar os dentes 2-3x por semana e cortar as unhas mensalmente!';
  }

  if (lowerMessage.includes('exercício') || lowerMessage.includes('passeio') || lowerMessage.includes('atividade')) {
    if (petData && petData.length > 0) {
      const pet = petData[0];
      return `🐾 ${pet.name} precisa de exercícios diários! Cães de porte médio/grande precisam de 30-60 minutos de atividade por dia. Raças pequenas podem precisar de menos. Passeios regulares ajudam na saúde física e mental, além de fortalecer o vínculo entre vocês!`;
    }
    return '🐾 Exercícios diários são essenciais! Cães precisam de 30-60 minutos de atividade por dia (varia por raça). Passeios, brincadeiras e jogos mentais mantêm seu pet saudável e feliz. Gatos também se beneficiam de 15-30 minutos de brincadeiras interativas diárias.';
  }

  if (lowerMessage.includes('doente') || lowerMessage.includes('doença') || lowerMessage.includes('sintoma')) {
    return '⚠️ Se seu pet apresenta sintomas como vômito frequente, diarreia, falta de apetite, letargia ou qualquer comportamento anormal, é importante consultar um veterinário imediatamente. Não medique por conta própria. Em casos de emergência (envenenamento, convulsões, dificuldade respiratória), procure atendimento veterinário urgente!';
  }

  if (lowerMessage.includes('peso') || lowerMessage.includes('obesidade') || lowerMessage.includes('gordo')) {
    if (petData && petData.length > 0) {
      const pet = petData[0];
      return `🐾 ${pet.name} está com ${pet.weight}kg. Para manter o peso ideal, combine alimentação balanceada com exercícios regulares. Se notar ganho de peso excessivo, consulte seu veterinário para ajustar a dieta. Obesidade pode levar a problemas cardíacos, diabetes e articulares.`;
    }
    return '🐾 O peso ideal varia por raça e porte. Sinais de sobrepeso: dificuldade em sentir as costelas, falta de cintura definida. Mantenha exercícios regulares e controle as porções de comida. Consulte seu veterinário para um plano de emagrecimento seguro se necessário.';
  }

  // Resposta padrão mais útil
  return '🐾 Olá! Sou seu assistente veterinário. Posso ajudar com dúvidas sobre vacinas, alimentação, cuidados diários, exercícios e saúde do seu pet. Como posso ajudar você hoje? Se for uma emergência, procure um veterinário imediatamente!';
}
