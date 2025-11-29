import { NextRequest, NextResponse } from 'next/server';
import * as pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';

// Initialize AI clients
const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

const anthropic = process.env.ANTHROPIC_API_KEY ? new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
}) : null;

// Extract text from uploaded file
async function extractTextFromFile(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());

  if (file.type === 'application/pdf') {
    const data = await (pdfParse as any).default(buffer);
    return data.text;
  } else if (
    file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    file.type === 'application/msword'
  ) {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  throw new Error('Unsupported file type');
}

// Extract key information from protocol using AI
async function extractProtocolInfo(text: string, aiProvider: string) {
  const prompt = `You are an expert at analyzing clinical trial protocols and informed consent forms (ICFs).

Analyze the following clinical trial document and extract ONLY the key information needed for patient recruitment ads.

Extract:
1. Study Title (brief, patient-friendly version)
2. Compensation (if mentioned, exact amount or range)
3. Duration (time commitment for participants)
4. Key Eligibility Criteria (3-5 most important criteria)
5. Location/Site (where the study is conducted)

Return ONLY a JSON object with this exact structure:
{
  "studyTitle": "brief study title",
  "compensation": "amount or 'Compensation provided' or 'Not specified'",
  "duration": "time period",
  "eligibility": ["criterion 1", "criterion 2", "criterion 3"],
  "location": "city/state or site name"
}

Document text:
${text.substring(0, 15000)}`;

  if (aiProvider === 'openai' && openai) {
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
      temperature: 0.3,
    });

    return JSON.parse(response.choices[0].message.content || '{}');
  } else if (aiProvider === 'anthropic' && anthropic) {
    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2000,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
    });

    const content = response.content[0];
    if (content.type === 'text') {
      // Extract JSON from the response
      const jsonMatch = content.text.match(/\{[\s\S]*\}/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : {};
    }
  }

  throw new Error('No AI provider configured');
}

// Generate ads using AI
async function generateAds(
  extractedInfo: any,
  sentiment: string,
  imageType: string,
  aiProvider: string
) {
  const sentimentDescriptions = {
    professional: 'formal, trustworthy, and authoritative',
    friendly: 'warm, approachable, and conversational',
    urgent: 'compelling, timely, and action-oriented',
  };

  const imageTypeDescriptions = {
    template: 'clean text-based graphic design',
    stock: 'real people in medical/research settings',
    'ai-generated': 'unique AI-generated medical imagery',
    mixed: 'variety of visual styles',
  };

  const prompt = `You are an expert at creating IRB-compliant clinical trial recruitment advertisements for Facebook/Meta.

Study Information:
- Title: ${extractedInfo.studyTitle}
- Compensation: ${extractedInfo.compensation}
- Duration: ${extractedInfo.duration}
- Eligibility: ${extractedInfo.eligibility.join(', ')}
- Location: ${extractedInfo.location}

Create 10 different Facebook ad variations with these requirements:
- Tone: ${sentimentDescriptions[sentiment as keyof typeof sentimentDescriptions]}
- Image style: ${imageTypeDescriptions[imageType as keyof typeof imageTypeDescriptions]}
- IRB compliant (no exaggerated claims, accurate information only)
- Facebook ad best practices (short headline, compelling body, clear CTA)
- Target different angles (compensation focus, convenience, health impact, etc.)

Return ONLY a JSON array with 10 ads in this exact format:
[
  {
    "id": 1,
    "headline": "compelling headline (5-10 words)",
    "body": "ad body text (2-3 sentences, max 125 characters)",
    "cta": "call to action button text (2-3 words)",
    "imageType": "${imageType}",
    "imagePlaceholder": "brief description of what image should show"
  },
  ...
]

Ensure variety in approach: some focus on compensation, others on health benefits, convenience, making a difference, etc.`;

  if (aiProvider === 'openai' && openai) {
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    });

    const content = response.choices[0].message.content || '{}';
    const parsed = JSON.parse(content);
    return parsed.ads || parsed;
  } else if (aiProvider === 'anthropic' && anthropic) {
    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4000,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    });

    const content = response.content[0];
    if (content.type === 'text') {
      const jsonMatch = content.text.match(/\[[\s\S]*\]/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
    }
  }

  throw new Error('No AI provider configured');
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const sentiment = formData.get('sentiment') as string || 'professional';
    const imageType = formData.get('imageType') as string || 'mixed';
    const aiProvider = formData.get('aiProvider') as string || 'openai';

    if (!file) {
      return NextResponse.json(
        { error: 'No file uploaded' },
        { status: 400 }
      );
    }

    // Check if API keys are configured
    if (aiProvider === 'openai' && !openai) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured. Add OPENAI_API_KEY to .env.local' },
        { status: 500 }
      );
    }

    if (aiProvider === 'anthropic' && !anthropic) {
      return NextResponse.json(
        { error: 'Anthropic API key not configured. Add ANTHROPIC_API_KEY to .env.local' },
        { status: 500 }
      );
    }

    // Extract text from file
    const text = await extractTextFromFile(file);

    // Extract key information from protocol
    const extractedInfo = await extractProtocolInfo(text, aiProvider);

    // Generate ads
    const ads = await generateAds(extractedInfo, sentiment, imageType, aiProvider);

    return NextResponse.json({
      extractedInfo,
      ads,
    });
  } catch (error: any) {
    console.error('Error processing protocol:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to process protocol' },
      { status: 500 }
    );
  }
}
