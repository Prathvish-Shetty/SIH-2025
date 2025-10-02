// Utility functions to process DharmicData repository content
// This would integrate with the actual JSON files from the repository

export interface VerseData {
  text: string
  transliteration?: string
  translation_english?: string
  translation_hindi?: string
  chapter?: string
  verse?: number
  book?: string
  source: string
}

export interface TextMetadata {
  name: string
  hindi_name: string
  description: string
  total_chapters?: number
  total_verses?: number
  language: string
}

// Mock data structure based on DharmicData repository format
export const DHARMIC_TEXTS: Record<string, TextMetadata> = {
  rigveda: {
    name: "Rigveda",
    hindi_name: "ऋग्वेद",
    description: "The oldest of the four Vedas, containing hymns and mantras",
    total_chapters: 10,
    language: "Sanskrit",
  },
  yajurveda: {
    name: "Yajurveda",
    hindi_name: "यजुर्वेद",
    description: "Contains ritual procedures and sacrificial formulas",
    total_chapters: 40,
    language: "Sanskrit",
  },
  atharvaveda: {
    name: "Atharvaveda",
    hindi_name: "अथर्ववेद",
    description: "Contains spells, charms, and practical life guidance",
    total_chapters: 20,
    language: "Sanskrit",
  },
  mahabharata: {
    name: "Mahabharata",
    hindi_name: "महाभारत",
    description: "The great epic containing the Bhagavad Gita",
    total_chapters: 18,
    language: "Sanskrit",
  },
  bhagavad_gita: {
    name: "Srimad Bhagavad Gita",
    hindi_name: "श्रीमद्भगवद्गीता",
    description: "Krishna's teachings to Arjuna on the battlefield",
    total_chapters: 18,
    total_verses: 700,
    language: "Sanskrit",
  },
  valmiki_ramayana: {
    name: "Valmiki Ramayana",
    hindi_name: "वाल्मीकि रामायण",
    description: "The original Ramayana epic by sage Valmiki",
    total_chapters: 7,
    language: "Sanskrit",
  },
  ramcharitmanas: {
    name: "Ramcharitmanas",
    hindi_name: "रामचरितमानस",
    description: "Tulsidas's version of the Ramayana in Awadhi",
    total_chapters: 7,
    language: "Awadhi",
  },
}

// Function to search verses by keyword
export function searchVerses(query: string, textSource?: string): VerseData[] {
  // This would integrate with the actual JSON data from DharmicData
  // For now, returning mock data structure
  return []
}

// Function to get specific verse
export function getVerse(source: string, chapter: number, verse: number): VerseData | null {
  // This would fetch from the actual JSON files
  return null
}

// Function to get random verse from a text
export function getRandomVerse(source: string): VerseData | null {
  // This would randomly select from the JSON data
  return null
}

// Function to format verse for display
export function formatVerse(verse: VerseData, language: "english" | "hindi" = "english"): string {
  let formatted = `**${verse.source}**`

  if (verse.chapter && verse.verse) {
    formatted += ` - Chapter ${verse.chapter}, Verse ${verse.verse}\n\n`
  }

  // Sanskrit/Original text
  formatted += `**Original Text:**\n${verse.text}\n\n`

  // Transliteration if available
  if (verse.transliteration) {
    formatted += `**Transliteration:**\n${verse.transliteration}\n\n`
  }

  // Translation based on language preference
  if (language === "hindi" && verse.translation_hindi) {
    formatted += `**हिंदी अनुवाद:**\n${verse.translation_hindi}\n\n`
  }

  if (verse.translation_english) {
    formatted += `**English Translation:**\n${verse.translation_english}\n\n`
  }

  return formatted
}

// Function to get text statistics
export function getTextStats(source: string): TextMetadata | null {
  return DHARMIC_TEXTS[source.toLowerCase()] || null
}
