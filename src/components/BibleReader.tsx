import React, { useState, useRef, useEffect } from 'react';

type Canon = 'PROTESTANT' | 'NEW_TESTAMENT' | 'CATHOLIC' | 'GNOSTIC' | 'ETHIOPIAN' | 'TORAH';
type Language = 'PT' | 'EN';

const BIBLE_DATA: Record<Canon, Record<Language, { id: string; name: string }[]>> = {
  PROTESTANT: {
    PT: [
      { id: 'nvi', name: 'NVI - Nova Versão Internacional' },
      { id: 'arc', name: 'ARC - Almeida Revista e Corrigida' },
      { id: 'ara', name: 'ARA - Almeida Revista e Atualizada' },
      { id: 'naa', name: 'NAA - Nova Almeida Atualizada' },
      { id: 'ntlh', name: 'NTLH - Nova Tradução na Linguagem de Hoje' },
      { id: 'kja', name: 'KJA - King James Atualizada' },
      { id: 'nvt', name: 'NVT - Nova Versão Transformadora' },
      { id: 'a21', name: 'A21 - Almeida Século 21' },
    ],
    EN: [
      { id: 'niv', name: 'NIV - New International Version' },
      { id: 'kjv', name: 'KJV - King James Version' },
      { id: 'esv', name: 'ESV - English Standard Version' },
      { id: 'nkjv', name: 'NKJV - New King James Version' },
      { id: 'nlt', name: 'NLT - New Living Translation' },
      { id: 'nasb', name: 'NASB - New American Standard Bible' },
      { id: 'rsv', name: 'RSV - Revised Standard Version' },
      { id: 'asv', name: 'ASV - American Standard Version' },
      { id: 'web', name: 'WEB - World English Bible' },
    ]
  },
  NEW_TESTAMENT: {
    PT: [
      { id: 'nvi-nt', name: 'NVI - Novo Testamento' },
      { id: 'arc-nt', name: 'ARC - Novo Testamento' },
    ],
    EN: [
      { id: 'niv-nt', name: 'NIV - New Testament' },
      { id: 'kjv-nt', name: 'KJV - New Testament' },
    ]
  },
  CATHOLIC: {
    PT: [
      { id: 'ave', name: 'Ave Maria' },
      { id: 'cnbb', name: 'CNBB - Tradução Oficial' },
      { id: 'bj', name: 'BJ - Bíblia de Jerusalém' },
      { id: 'teb', name: 'TEB - Tradução Ecumênica da Bíblia' },
      { id: 'bp', name: 'BP - Bíblia do Peregrino' },
    ],
    EN: [
      { id: 'nab', name: 'NAB - New American Bible' },
      { id: 'njb', name: 'NJB - New Jerusalem Bible' },
      { id: 'rsv-ce', name: 'RSV-CE - Revised Standard Version Catholic Edition' },
      { id: 'dr', name: 'Douay-Rheims Bible' },
      { id: 'nrsv-ce', name: 'NRSV-CE - New Revised Standard Version Catholic Edition' },
    ]
  },
  GNOSTIC: {
    PT: [
      { id: 'nag-hammadi', name: 'Biblioteca de Nag Hammadi (Completa)' },
      { id: 'tome', name: 'Evangelho de Tomé' },
      { id: 'maria', name: 'Evangelho de Maria Madalena' },
      { id: 'judas', name: 'Evangelho de Judas' },
      { id: 'filipe', name: 'Evangelho de Filipe' },
      { id: 'pistis', name: 'Pistis Sophia' },
      { id: 'verdade', name: 'Evangelho da Verdade' },
      { id: 'egipcios', name: 'Evangelho dos Egípcios' },
    ],
    EN: [
      { id: 'nag-hammadi-en', name: 'Nag Hammadi Library (Complete)' },
      { id: 'thomas', name: 'Gospel of Thomas' },
      { id: 'mary', name: 'Gospel of Mary' },
      { id: 'judas-en', name: 'Gospel of Judas' },
      { id: 'philip', name: 'Gospel of Philip' },
      { id: 'pistis-en', name: 'Pistis Sophia' },
      { id: 'truth', name: 'Gospel of Truth' },
      { id: 'egyptians', name: 'Gospel of the Egyptians' },
    ]
  },
  ETHIOPIAN: {
    PT: [
      { id: 'enoque', name: 'Livro de Enoque (1 Enoque)' },
      { id: 'jubileus', name: 'Livro dos Jubileus' },
      { id: 'tewahedo', name: 'Cânon Ortodoxo Tewahedo' },
      { id: 'kebra', name: 'Kebra Nagast (A Glória dos Reis)' },
    ],
    EN: [
      { id: 'enoch', name: 'Book of Enoch (1 Enoch)' },
      { id: 'jubilees', name: 'Book of Jubilees' },
      { id: 'tewahedo-en', name: 'Ethiopian Orthodox Tewahedo Bible' },
      { id: 'kebra-en', name: 'Kebra Nagast (The Glory of Kings)' },
    ]
  },
  TORAH: {
    PT: [
      { id: 'torah-pt', name: 'Torá (Hebraico/Português)' },
      { id: 'tanakh-pt', name: 'Tanakh (Bíblia Hebraica)' },
    ],
    EN: [
      { id: 'torah-en', name: 'Torah (Hebrew/English)' },
      { id: 'tanakh-en', name: 'Tanakh (Hebrew Bible)' },
    ]
  }
};

// Book Data Structure
const BOOKS_DATA: Record<Canon, Record<Language, { id: string; name: string; chapters: number }[]>> = {
  PROTESTANT: {
    PT: [
      { id: 'GEN', name: 'Gênesis', chapters: 50 },
      { id: 'EXO', name: 'Êxodo', chapters: 40 },
      { id: 'LEV', name: 'Levítico', chapters: 27 },
      { id: 'NUM', name: 'Números', chapters: 36 },
      { id: 'DEU', name: 'Deuteronômio', chapters: 34 },
      { id: 'JOS', name: 'Josué', chapters: 24 },
      { id: 'JDG', name: 'Juízes', chapters: 21 },
      { id: 'RUT', name: 'Rute', chapters: 4 },
      { id: '1SA', name: '1 Samuel', chapters: 31 },
      { id: '2SA', name: '2 Samuel', chapters: 24 },
      { id: '1KI', name: '1 Reis', chapters: 22 },
      { id: '2KI', name: '2 Reis', chapters: 25 },
      { id: '1CH', name: '1 Crônicas', chapters: 29 },
      { id: '2CH', name: '2 Crônicas', chapters: 36 },
      { id: 'EZR', name: 'Esdras', chapters: 10 },
      { id: 'NEH', name: 'Neemias', chapters: 13 },
      { id: 'EST', name: 'Ester', chapters: 10 },
      { id: 'JOB', name: 'Jó', chapters: 42 },
      { id: 'PSA', name: 'Salmos', chapters: 150 },
      { id: 'PRO', name: 'Provérbios', chapters: 31 },
      { id: 'ECC', name: 'Eclesiastes', chapters: 12 },
      { id: 'SNG', name: 'Cantares', chapters: 8 },
      { id: 'ISA', name: 'Isaías', chapters: 66 },
      { id: 'JER', name: 'Jeremias', chapters: 52 },
      { id: 'LAM', name: 'Lamentações', chapters: 5 },
      { id: 'EZK', name: 'Ezequiel', chapters: 48 },
      { id: 'DAN', name: 'Daniel', chapters: 12 },
      { id: 'HOS', name: 'Oseias', chapters: 14 },
      { id: 'JOL', name: 'Joel', chapters: 3 },
      { id: 'AMO', name: 'Amós', chapters: 9 },
      { id: 'OBA', name: 'Obadias', chapters: 1 },
      { id: 'JON', name: 'Jonas', chapters: 4 },
      { id: 'MIC', name: 'Miqueias', chapters: 7 },
      { id: 'NAM', name: 'Naum', chapters: 3 },
      { id: 'HAB', name: 'Habacuque', chapters: 3 },
      { id: 'ZEP', name: 'Sofonias', chapters: 3 },
      { id: 'HAG', name: 'Ageu', chapters: 2 },
      { id: 'ZEC', name: 'Zacarias', chapters: 14 },
      { id: 'MAL', name: 'Malaquias', chapters: 4 },
      { id: 'MAT', name: 'Mateus', chapters: 28 },
      { id: 'MRK', name: 'Marcos', chapters: 16 },
      { id: 'LUK', name: 'Lucas', chapters: 24 },
      { id: 'JHN', name: 'João', chapters: 21 },
      { id: 'ACT', name: 'Atos', chapters: 28 },
      { id: 'ROM', name: 'Romanos', chapters: 16 },
      { id: '1CO', name: '1 Coríntios', chapters: 16 },
      { id: '2CO', name: '2 Coríntios', chapters: 13 },
      { id: 'GAL', name: 'Gálatas', chapters: 6 },
      { id: 'EPH', name: 'Efésios', chapters: 6 },
      { id: 'PHP', name: 'Filipenses', chapters: 4 },
      { id: 'COL', name: 'Colossenses', chapters: 4 },
      { id: '1TH', name: '1 Tessalonicenses', chapters: 5 },
      { id: '2TH', name: '2 Tessalonicenses', chapters: 3 },
      { id: '1TI', name: '1 Timóteo', chapters: 6 },
      { id: '2TI', name: '2 Timóteo', chapters: 4 },
      { id: 'TIT', name: 'Tito', chapters: 3 },
      { id: 'PHM', name: 'Filemom', chapters: 1 },
      { id: 'HEB', name: 'Hebreus', chapters: 13 },
      { id: 'JAS', name: 'Tiago', chapters: 5 },
      { id: '1PE', name: '1 Pedro', chapters: 5 },
      { id: '2PE', name: '2 Pedro', chapters: 3 },
      { id: '1JN', name: '1 João', chapters: 5 },
      { id: '2JN', name: '2 João', chapters: 1 },
      { id: '3JN', name: '3 João', chapters: 1 },
      { id: 'JUD', name: 'Judas', chapters: 1 },
      { id: 'REV', name: 'Apocalipse', chapters: 22 },
    ],
    EN: [
      { id: 'GEN', name: 'Genesis', chapters: 50 },
      { id: 'EXO', name: 'Exodus', chapters: 40 },
      { id: 'LEV', name: 'Leviticus', chapters: 27 },
      { id: 'NUM', name: 'Numbers', chapters: 36 },
      { id: 'DEU', name: 'Deuteronomy', chapters: 34 },
      { id: 'JOS', name: 'Joshua', chapters: 24 },
      { id: 'JDG', name: 'Judges', chapters: 21 },
      { id: 'RUT', name: 'Ruth', chapters: 4 },
      { id: '1SA', name: '1 Samuel', chapters: 31 },
      { id: '2SA', name: '2 Samuel', chapters: 24 },
      { id: '1KI', name: '1 Kings', chapters: 22 },
      { id: '2KI', name: '2 Kings', chapters: 25 },
      { id: '1CH', name: '1 Chronicles', chapters: 29 },
      { id: '2CH', name: '2 Chronicles', chapters: 36 },
      { id: 'EZR', name: 'Ezra', chapters: 10 },
      { id: 'NEH', name: 'Nehemiah', chapters: 13 },
      { id: 'EST', name: 'Esther', chapters: 10 },
      { id: 'JOB', name: 'Job', chapters: 42 },
      { id: 'PSA', name: 'Psalms', chapters: 150 },
      { id: 'PRO', name: 'Proverbs', chapters: 31 },
      { id: 'ECC', name: 'Ecclesiastes', chapters: 12 },
      { id: 'SNG', name: 'Song of Solomon', chapters: 8 },
      { id: 'ISA', name: 'Isaiah', chapters: 66 },
      { id: 'JER', name: 'Jeremiah', chapters: 52 },
      { id: 'LAM', name: 'Lamentations', chapters: 5 },
      { id: 'EZK', name: 'Ezekiel', chapters: 48 },
      { id: 'DAN', name: 'Daniel', chapters: 12 },
      { id: 'HOS', name: 'Hosea', chapters: 14 },
      { id: 'JOL', name: 'Joel', chapters: 3 },
      { id: 'AMO', name: 'Amos', chapters: 9 },
      { id: 'OBA', name: 'Obadiah', chapters: 1 },
      { id: 'JON', name: 'Jonah', chapters: 4 },
      { id: 'MIC', name: 'Micah', chapters: 7 },
      { id: 'NAM', name: 'Nahum', chapters: 3 },
      { id: 'HAB', name: 'Habakkuk', chapters: 3 },
      { id: 'ZEP', name: 'Zephaniah', chapters: 3 },
      { id: 'HAG', name: 'Haggai', chapters: 2 },
      { id: 'ZEC', name: 'Zechariah', chapters: 14 },
      { id: 'MAL', name: 'Malachi', chapters: 4 },
      { id: 'MAT', name: 'Matthew', chapters: 28 },
      { id: 'MRK', name: 'Mark', chapters: 16 },
      { id: 'LUK', name: 'Luke', chapters: 24 },
      { id: 'JHN', name: 'John', chapters: 21 },
      { id: 'ACT', name: 'Acts', chapters: 28 },
      { id: 'ROM', name: 'Romans', chapters: 16 },
      { id: '1CO', name: '1 Corinthians', chapters: 16 },
      { id: '2CO', name: '2 Corinthians', chapters: 13 },
      { id: 'GAL', name: 'Galatians', chapters: 6 },
      { id: 'EPH', name: 'Ephesians', chapters: 6 },
      { id: 'PHP', name: 'Philippians', chapters: 4 },
      { id: 'COL', name: 'Colossians', chapters: 4 },
      { id: '1TH', name: '1 Thessalonians', chapters: 5 },
      { id: '2TH', name: '2 Thessalonians', chapters: 3 },
      { id: '1TI', name: '1 Timothy', chapters: 6 },
      { id: '2TI', name: '2 Timothy', chapters: 4 },
      { id: 'TIT', name: 'Titus', chapters: 3 },
      { id: 'PHM', name: 'Philemon', chapters: 1 },
      { id: 'HEB', name: 'Hebrews', chapters: 13 },
      { id: 'JAS', name: 'James', chapters: 5 },
      { id: '1PE', name: '1 Peter', chapters: 5 },
      { id: '2PE', name: '2 Peter', chapters: 3 },
      { id: '1JN', name: '1 John', chapters: 5 },
      { id: '2JN', name: '2 John', chapters: 1 },
      { id: '3JN', name: '3 John', chapters: 1 },
      { id: 'JUD', name: 'Jude', chapters: 1 },
      { id: 'REV', name: 'Revelation', chapters: 22 },
    ]
  },
  NEW_TESTAMENT: {
    PT: [
      { id: 'MAT', name: 'Mateus', chapters: 28 },
      { id: 'MRK', name: 'Marcos', chapters: 16 },
      { id: 'LUK', name: 'Lucas', chapters: 24 },
      { id: 'JHN', name: 'João', chapters: 21 },
      { id: 'ACT', name: 'Atos', chapters: 28 },
      { id: 'ROM', name: 'Romanos', chapters: 16 },
      { id: '1CO', name: '1 Coríntios', chapters: 16 },
      { id: '2CO', name: '2 Coríntios', chapters: 13 },
      { id: 'GAL', name: 'Gálatas', chapters: 6 },
      { id: 'EPH', name: 'Efésios', chapters: 6 },
      { id: 'PHP', name: 'Filipenses', chapters: 4 },
      { id: 'COL', name: 'Colossenses', chapters: 4 },
      { id: '1TH', name: '1 Tessalonicenses', chapters: 5 },
      { id: '2TH', name: '2 Tessalonicenses', chapters: 3 },
      { id: '1TI', name: '1 Timóteo', chapters: 6 },
      { id: '2TI', name: '2 Timóteo', chapters: 4 },
      { id: 'TIT', name: 'Tito', chapters: 3 },
      { id: 'PHM', name: 'Filemom', chapters: 1 },
      { id: 'HEB', name: 'Hebreus', chapters: 13 },
      { id: 'JAS', name: 'Tiago', chapters: 5 },
      { id: '1PE', name: '1 Pedro', chapters: 5 },
      { id: '2PE', name: '2 Pedro', chapters: 3 },
      { id: '1JN', name: '1 João', chapters: 5 },
      { id: '2JN', name: '2 João', chapters: 1 },
      { id: '3JN', name: '3 João', chapters: 1 },
      { id: 'JUD', name: 'Judas', chapters: 1 },
      { id: 'REV', name: 'Apocalipse', chapters: 22 },
    ],
    EN: [
      { id: 'MAT', name: 'Matthew', chapters: 28 },
      { id: 'MRK', name: 'Mark', chapters: 16 },
      { id: 'LUK', name: 'Luke', chapters: 24 },
      { id: 'JHN', name: 'John', chapters: 21 },
      { id: 'ACT', name: 'Acts', chapters: 28 },
      { id: 'ROM', name: 'Romans', chapters: 16 },
      { id: '1CO', name: '1 Corinthians', chapters: 16 },
      { id: '2CO', name: '2 Corinthians', chapters: 13 },
      { id: 'GAL', name: 'Galatians', chapters: 6 },
      { id: 'EPH', name: 'Ephesians', chapters: 6 },
      { id: 'PHP', name: 'Philippians', chapters: 4 },
      { id: 'COL', name: 'Colossians', chapters: 4 },
      { id: '1TH', name: '1 Thessalonians', chapters: 5 },
      { id: '2TH', name: '2 Thessalonians', chapters: 3 },
      { id: '1TI', name: '1 Timothy', chapters: 6 },
      { id: '2TI', name: '2 Timothy', chapters: 4 },
      { id: 'TIT', name: 'Titus', chapters: 3 },
      { id: 'PHM', name: 'Philemon', chapters: 1 },
      { id: 'HEB', name: 'Hebrews', chapters: 13 },
      { id: 'JAS', name: 'James', chapters: 5 },
      { id: '1PE', name: '1 Peter', chapters: 5 },
      { id: '2PE', name: '2 Peter', chapters: 3 },
      { id: '1JN', name: '1 John', chapters: 5 },
      { id: '2JN', name: '2 John', chapters: 1 },
      { id: '3JN', name: '3 John', chapters: 1 },
      { id: 'JUD', name: 'Jude', chapters: 1 },
      { id: 'REV', name: 'Revelation', chapters: 22 },
    ]
  },
  CATHOLIC: {
    PT: [
      { id: 'GEN', name: 'Gênesis', chapters: 50 },
      { id: 'EXO', name: 'Êxodo', chapters: 40 },
      { id: 'LEV', name: 'Levítico', chapters: 27 },
      { id: 'NUM', name: 'Números', chapters: 36 },
      { id: 'DEU', name: 'Deuteronômio', chapters: 34 },
      { id: 'JOS', name: 'Josué', chapters: 24 },
      { id: 'JDG', name: 'Juízes', chapters: 21 },
      { id: 'RUT', name: 'Rute', chapters: 4 },
      { id: '1SA', name: '1 Samuel', chapters: 31 },
      { id: '2SA', name: '2 Samuel', chapters: 24 },
      { id: '1KI', name: '1 Reis', chapters: 22 },
      { id: '2KI', name: '2 Reis', chapters: 25 },
      { id: '1CH', name: '1 Crônicas', chapters: 29 },
      { id: '2CH', name: '2 Crônicas', chapters: 36 },
      { id: 'EZR', name: 'Esdras', chapters: 10 },
      { id: 'NEH', name: 'Neemias', chapters: 13 },
      { id: 'TOB', name: 'Tobias', chapters: 14 },
      { id: 'JDT', name: 'Judite', chapters: 16 },
      { id: 'EST', name: 'Ester', chapters: 10 },
      { id: '1MA', name: '1 Macabeus', chapters: 16 },
      { id: '2MA', name: '2 Macabeus', chapters: 15 },
      { id: 'JOB', name: 'Jó', chapters: 42 },
      { id: 'PSA', name: 'Salmos', chapters: 150 },
      { id: 'PRO', name: 'Provérbios', chapters: 31 },
      { id: 'ECC', name: 'Eclesiastes', chapters: 12 },
      { id: 'SNG', name: 'Cântico dos Cânticos', chapters: 8 },
      { id: 'WIS', name: 'Sabedoria', chapters: 19 },
      { id: 'SIR', name: 'Eclesiástico', chapters: 51 },
      { id: 'ISA', name: 'Isaías', chapters: 66 },
      { id: 'JER', name: 'Jeremias', chapters: 52 },
      { id: 'LAM', name: 'Lamentações', chapters: 5 },
      { id: 'BAR', name: 'Baruque', chapters: 6 },
      { id: 'EZK', name: 'Ezequiel', chapters: 48 },
      { id: 'DAN', name: 'Daniel', chapters: 12 },
      { id: 'HOS', name: 'Oseias', chapters: 14 },
      { id: 'JOL', name: 'Joel', chapters: 3 },
      { id: 'AMO', name: 'Amós', chapters: 9 },
      { id: 'OBA', name: 'Abdias', chapters: 1 },
      { id: 'JON', name: 'Jonas', chapters: 4 },
      { id: 'MIC', name: 'Miqueias', chapters: 7 },
      { id: 'NAM', name: 'Naum', chapters: 3 },
      { id: 'HAB', name: 'Habacuque', chapters: 3 },
      { id: 'ZEP', name: 'Sofonias', chapters: 3 },
      { id: 'HAG', name: 'Ageu', chapters: 2 },
      { id: 'ZEC', name: 'Zacarias', chapters: 14 },
      { id: 'MAL', name: 'Malaquias', chapters: 4 },
      { id: 'MAT', name: 'Mateus', chapters: 28 },
      { id: 'MRK', name: 'Marcos', chapters: 16 },
      { id: 'LUK', name: 'Lucas', chapters: 24 },
      { id: 'JHN', name: 'João', chapters: 21 },
      { id: 'ACT', name: 'Atos', chapters: 28 },
      { id: 'ROM', name: 'Romanos', chapters: 16 },
      { id: '1CO', name: '1 Coríntios', chapters: 16 },
      { id: '2CO', name: '2 Coríntios', chapters: 13 },
      { id: 'GAL', name: 'Gálatas', chapters: 6 },
      { id: 'EPH', name: 'Efésios', chapters: 6 },
      { id: 'PHP', name: 'Filipenses', chapters: 4 },
      { id: 'COL', name: 'Colossenses', chapters: 4 },
      { id: '1TH', name: '1 Tessalonicenses', chapters: 5 },
      { id: '2TH', name: '2 Tessalonicenses', chapters: 3 },
      { id: '1TI', name: '1 Timóteo', chapters: 6 },
      { id: '2TI', name: '2 Timóteo', chapters: 4 },
      { id: 'TIT', name: 'Tito', chapters: 3 },
      { id: 'PHM', name: 'Filemom', chapters: 1 },
      { id: 'HEB', name: 'Hebreus', chapters: 13 },
      { id: 'JAS', name: 'Tiago', chapters: 5 },
      { id: '1PE', name: '1 Pedro', chapters: 5 },
      { id: '2PE', name: '2 Pedro', chapters: 3 },
      { id: '1JN', name: '1 João', chapters: 5 },
      { id: '2JN', name: '2 João', chapters: 1 },
      { id: '3JN', name: '3 João', chapters: 1 },
      { id: 'JUD', name: 'Judas', chapters: 1 },
      { id: 'REV', name: 'Apocalipse', chapters: 22 },
    ],
    EN: [
      { id: 'GEN', name: 'Genesis', chapters: 50 },
      { id: 'MAT', name: 'Matthew', chapters: 28 },
    ]
  },
  GNOSTIC: {
    PT: [
      { id: 'TOME', name: 'Evangelho de Tomé', chapters: 1 },
      { id: 'MARIA', name: 'Evangelho de Maria', chapters: 1 },
      { id: 'JUDAS', name: 'Evangelho de Judas', chapters: 1 },
      { id: 'FILIPE', name: 'Evangelho de Filipe', chapters: 1 },
      { id: 'PISTIS', name: 'Pistis Sophia', chapters: 1 },
      { id: 'VERDADE', name: 'Evangelho da Verdade', chapters: 1 },
      { id: 'EGIPCIOS', name: 'Evangelho dos Egípcios', chapters: 1 },
    ],
    EN: [
      { id: 'THOMAS', name: 'Gospel of Thomas', chapters: 1 },
      { id: 'MARY', name: 'Gospel of Mary', chapters: 1 },
      { id: 'JUDAS', name: 'Gospel of Judas', chapters: 1 },
      { id: 'PHILIP', name: 'Gospel of Philip', chapters: 1 },
      { id: 'PISTIS', name: 'Pistis Sophia', chapters: 1 },
      { id: 'TRUTH', name: 'Gospel of Truth', chapters: 1 },
      { id: 'EGYPTIANS', name: 'Gospel of the Egyptians', chapters: 1 },
    ]
  },
  ETHIOPIAN: {
    PT: [
      { id: 'ENOQUE', name: 'Livro de Enoque (1 Enoque)', chapters: 108 },
      { id: 'JUBILEUS', name: 'Livro dos Jubileus', chapters: 50 },
      { id: 'KEBRA', name: 'Kebra Nagast', chapters: 117 },
      { id: 'GEN', name: 'Gênesis', chapters: 50 },
      { id: 'EXO', name: 'Êxodo', chapters: 40 },
      { id: 'LEV', name: 'Levítico', chapters: 27 },
      { id: 'NUM', name: 'Números', chapters: 36 },
      { id: 'DEU', name: 'Deuteronômio', chapters: 34 },
      // ... Ethiopian canon includes standard OT/NT + extras, adding core for now
    ],
    EN: [
      { id: 'ENOCH', name: 'Book of Enoch (1 Enoch)', chapters: 108 },
      { id: 'JUBILEES', name: 'Book of Jubilees', chapters: 50 },
      { id: 'KEBRA', name: 'Kebra Nagast', chapters: 117 },
      { id: 'GEN', name: 'Genesis', chapters: 50 },
      { id: 'EXO', name: 'Exodus', chapters: 40 },
      { id: 'LEV', name: 'Leviticus', chapters: 27 },
      { id: 'NUM', name: 'Numbers', chapters: 36 },
      { id: 'DEU', name: 'Deuteronomy', chapters: 34 },
    ]
  },
  TORAH: {
    PT: [
      { id: 'GEN', name: 'Bereshit (Gênesis)', chapters: 50 },
      { id: 'EXO', name: 'Shemot (Êxodo)', chapters: 40 },
      { id: 'LEV', name: 'Vayikra (Levítico)', chapters: 27 },
      { id: 'NUM', name: 'Bamidbar (Números)', chapters: 36 },
      { id: 'DEU', name: 'Devarim (Deuteronômio)', chapters: 34 },
      { id: 'JOS', name: 'Yehoshua (Josué)', chapters: 24 },
      { id: 'JDG', name: 'Shoftim (Juízes)', chapters: 21 },
      { id: '1SA', name: 'Shmuel (Samuel)', chapters: 31 }, // Combined in Hebrew Bible usually, but keeping split for UI consistency
      { id: '1KI', name: 'Melachim (Reis)', chapters: 22 },
      { id: 'ISA', name: 'Yeshayahu (Isaías)', chapters: 66 },
      { id: 'JER', name: 'Yirmeyahu (Jeremias)', chapters: 52 },
      { id: 'EZK', name: 'Yechezkel (Ezequiel)', chapters: 48 },
      { id: 'HOS', name: 'Trei Asar (Os Doze Profetas)', chapters: 14 }, // Often grouped
      { id: 'PSA', name: 'Tehillim (Salmos)', chapters: 150 },
      { id: 'PRO', name: 'Mishlei (Provérbios)', chapters: 31 },
      { id: 'JOB', name: 'Iyov (Jó)', chapters: 42 },
      { id: 'SNG', name: 'Shir HaShirim (Cântico dos Cânticos)', chapters: 8 },
      { id: 'RUT', name: 'Rut (Rute)', chapters: 4 },
      { id: 'LAM', name: 'Eicha (Lamentações)', chapters: 5 },
      { id: 'ECC', name: 'Kohelet (Eclesiastes)', chapters: 12 },
      { id: 'EST', name: 'Esther (Ester)', chapters: 10 },
      { id: 'DAN', name: 'Daniel', chapters: 12 },
      { id: 'EZR', name: 'Ezra-Nechemia (Esdras-Neemias)', chapters: 10 },
      { id: '1CH', name: 'Divrei HaYamim (Crônicas)', chapters: 29 },
    ],
    EN: [
      { id: 'GEN', name: 'Bereshit (Genesis)', chapters: 50 },
      { id: 'EXO', name: 'Shemot (Exodus)', chapters: 40 },
      { id: 'LEV', name: 'Vayikra (Leviticus)', chapters: 27 },
      { id: 'NUM', name: 'Bamidbar (Numbers)', chapters: 36 },
      { id: 'DEU', name: 'Devarim (Deuteronomy)', chapters: 34 },
      { id: 'JOS', name: 'Yehoshua (Joshua)', chapters: 24 },
      { id: 'JDG', name: 'Shoftim (Judges)', chapters: 21 },
      { id: '1SA', name: 'Shmuel (Samuel)', chapters: 31 },
      { id: '1KI', name: 'Melachim (Kings)', chapters: 22 },
      { id: 'ISA', name: 'Yeshayahu (Isaiah)', chapters: 66 },
      { id: 'JER', name: 'Yirmeyahu (Jeremiah)', chapters: 52 },
      { id: 'EZK', name: 'Yechezkel (Ezekiel)', chapters: 48 },
      { id: 'HOS', name: 'Trei Asar (The Twelve Prophets)', chapters: 14 },
      { id: 'PSA', name: 'Tehillim (Psalms)', chapters: 150 },
      { id: 'PRO', name: 'Mishlei (Proverbs)', chapters: 31 },
      { id: 'JOB', name: 'Iyov (Job)', chapters: 42 },
      { id: 'SNG', name: 'Shir HaShirim (Song of Songs)', chapters: 8 },
      { id: 'RUT', name: 'Rut (Ruth)', chapters: 4 },
      { id: 'LAM', name: 'Eicha (Lamentations)', chapters: 5 },
      { id: 'ECC', name: 'Kohelet (Ecclesiastes)', chapters: 12 },
      { id: 'EST', name: 'Esther', chapters: 10 },
      { id: 'DAN', name: 'Daniel', chapters: 12 },
      { id: 'EZR', name: 'Ezra-Nechemia (Ezra-Nehemiah)', chapters: 10 },
      { id: '1CH', name: 'Divrei HaYamim (Chronicles)', chapters: 29 },
    ]
  }
};

// Mock Data for demonstration purposes
const BIBLE_CONTENT: Record<string, string[]> = {
  // Portuguese Content
  'PT-nvi-GEN-1': [
    "No princípio Deus criou os céus e a terra.",
    "Era a terra sem forma e vazia; trevas cobriam a face do abismo, e o Espírito de Deus se movia sobre a face das águas.",
    "Disse Deus: 'Haja luz', e houve luz.",
    "Deus viu que a luz era boa, e separou a luz das trevas.",
    "Deus chamou à luz dia, e às trevas chamou noite. Passaram-se a tarde e a manhã; esse foi o primeiro dia.",
    "Depois disse Deus: 'Haja entre as águas um firmamento que separe águas de águas'.",
    "Então Deus fez o firmamento e separou as águas que estavam embaixo do firmamento das que estavam por cima. E assim foi.",
    "Ao firmamento Deus chamou céu. Passaram-se a tarde e a manhã; esse foi o segundo dia.",
    "E disse Deus: 'Ajuntem-se num só lugar as águas que estão debaixo do céu, e apareça a parte seca'. E assim foi.",
    "À parte seca Deus chamou terra, e ao ajuntamento das águas chamou mares. E Deus viu que ficou bom.",
    "Então disse Deus: 'Cubra-se a terra de vegetação: plantas que dêem sementes e árvores cujos frutos produzam sementes de acordo com as suas espécies'. E assim foi.",
    "A terra fez brotar a vegetação: plantas que dão sementes de acordo com as suas espécies, e árvores cujos frutos produzem sementes de acordo com as suas espécies. E Deus viu que ficou bom.",
    "Passaram-se a tarde e a manhã; esse foi o terceiro dia.",
    "Disse Deus: 'Haja luminares no firmamento do céu para separar o dia da noite. Sirvam eles de sinais para marcar estações, dias e anos,",
    "e sirvam de luminares no firmamento do céu para iluminar a terra'. E assim foi.",
    "Deus fez os dois grandes luminares: o maior para governar o dia e o menor para governar a noite; fez também as estrelas.",
    "Deus os colocou no firmamento do céu para iluminar a terra,",
    "governar o dia e a noite, e separar a luz das trevas. E Deus viu que ficou bom.",
    "Passaram-se a tarde e a manhã; esse foi o quarto dia.",
    "Disse também Deus: 'Encham-se as águas de seres vivos, e voem as aves sobre a terra, sob o firmamento do céu'.",
    "Assim Deus criou os grandes animais aquáticos e os demais seres vivos que povoam as águas, de acordo com as suas espécies; e todas as aves, de acordo com as suas espécies. E Deus viu que ficou bom.",
    "Então Deus os abençoou, dizendo: 'Sejam férteis e multipliquem-se! Encham as águas dos mares! E multipliquem-se as aves na terra'.",
    "Passaram-se a tarde e a manhã; esse foi o quinto dia.",
    "E disse Deus: 'Produza a terra seres vivos de acordo com as suas espécies: rebanhos domésticos, animais selvagens e os demais seres vivos da terra, cada um de acordo com a sua espécie'. E assim foi.",
    "Deus fez os animais selvagens de acordo com as suas espécies, os rebanhos domésticos de acordo com as suas espécies, e os demais seres vivos da terra de acordo com as suas espécies. E Deus viu que ficou bom.",
    "Então disse Deus: 'Façamos o homem à nossa imagem, conforme a nossa semelhança. Domine ele sobre os peixes do mar, sobre as aves do céu, sobre os grandes animais de toda a terra e sobre todos os pequenos animais que se movem rente ao chão'.",
    "Criou Deus o homem à sua imagem, à imagem de Deus o criou; homem e mulher os criou.",
    "Deus os abençoou, e lhes disse: 'Sejam férteis e multipliquem-se! Encham e subjuguem a terra! Dominem sobre os peixes do mar, sobre as aves do céu e sobre todos os animais que se movem na terra'.",
    "Disse Deus: 'Eis que lhes dou todas as plantas que nascem em toda a terra e produzem sementes, e todas as árvores que dão frutos com sementes. Elas servirão de alimento para vocês.",
    "E dou todos os vegetais como alimento a tudo o que tem fôlego de vida: a todos os grandes animais da terra, a todas as aves do céu e a todas as criaturas que se movem rente ao chão'. E assim foi.",
    "Deus viu tudo o que havia feito, e tudo havia ficado muito bom. Passaram-se a tarde e a manhã; esse foi o sexto dia."
  ],
  'PT-arc-GEN-1': [
    "No princípio criou Deus o céu e a terra.",
    "E a terra era sem forma e vazia; e havia trevas sobre a face do abismo; e o Espírito de Deus se movia sobre a face das águas.",
    "E disse Deus: Haja luz; e houve luz.",
    "E viu Deus que era boa a luz; e fez Deus separação entre a luz e as trevas.",
    "E Deus chamou à luz Dia; e às trevas chamou Noite. E foi a tarde e a manhã, o dia primeiro.",
    "E disse Deus: Haja uma expansão no meio das águas, e haja separação entre águas e águas.",
    "E fez Deus a expansão, e fez separação entre as águas que estavam debaixo da expansão e as águas que estavam sobre a expansão; e assim foi.",
    "E chamou Deus à expansão Céus, e foi a tarde e a manhã, o dia segundo.",
    "E disse Deus: Ajuntem-se as águas debaixo dos céus num lugar; e apareça a porção seca; e assim foi.",
    "E chamou Deus à porção seca Terra; e ao ajuntamento das águas chamou Mares; e viu Deus que era bom.",
    "E disse Deus: Produza a terra erva verde, erva que dê semente, árvore frutífera que dê fruto segundo a sua espécie, cuja semente está nela sobre a terra; e assim foi.",
    "E a terra produziu erva, erva dando semente conforme a sua espécie, e a árvore frutífera, cuja semente está nela conforme a sua espécie; e viu Deus que era bom.",
    "E foi a tarde e a manhã, o dia terceiro.",
    "E disse Deus: Haja luminares na expansão dos céus, para haver separação entre o dia e a noite; e sejam eles para sinais e para tempos determinados e para dias e anos.",
    "E sejam para luminares na expansão dos céus, para iluminar a terra; e assim foi.",
    "E fez Deus os dois grandes luminares: o luminar maior para governar o dia, e o luminar menor para governar a noite; e fez as estrelas.",
    "E Deus os pôs na expansão dos céus para iluminar a terra,",
    "E para governar o dia e a noite, e para fazer separação entre a luz e as trevas; e viu Deus que era bom.",
    "E foi a tarde e a manhã, o dia quarto.",
    "E disse Deus: Produzam as águas abundantemente répteis de alma vivente; e voem as aves sobre a face da expansão dos céus.",
    "E Deus criou as grandes baleias, e todo o réptil de alma vivente que as águas abundantemente produziram conforme as suas espécies; e toda a ave de asas conforme a sua espécie; e viu Deus que era bom.",
    "E Deus os abençoou, dizendo: Frutificai e multiplicai-vos, e enchei as águas nos mares; e as aves se multipliquem na terra.",
    "E foi a tarde e a manhã, o dia quinto.",
    "E disse Deus: Produza a terra alma vivente conforme a sua espécie; gado, e répteis e feras da terra conforme a sua espécie; e assim foi.",
    "E fez Deus as feras da terra conforme a sua espécie, e o gado conforme a sua espécie, e todo o réptil da terra conforme a sua espécie; e viu Deus que era bom.",
    "E disse Deus: Façamos o homem à nossa imagem, conforme a nossa semelhança; e domine sobre os peixes do mar, e sobre as aves dos céus, e sobre o gado, e sobre toda a terra, e sobre todo o réptil que se move sobre a terra.",
    "E criou Deus o homem à sua imagem; à imagem de Deus o criou; homem e mulher os criou.",
    "E Deus os abençoou, e Deus lhes disse: Frutificai e multiplicai-vos, e enchei a terra, e sujeitai-a; e dominai sobre os peixes do mar e sobre as aves dos céus, e sobre todo o animal que se move sobre a terra.",
    "E disse Deus: Eis que vos tenho dado toda a erva que dê semente, que está sobre a face de toda a terra; e toda a árvore, em que há fruto que dê semente, ser-vos-á para mantimento.",
    "E a todo o animal da terra, e a toda a ave dos céus, e a todo o réptil da terra, em que há alma vivente, toda a erva verde será para mantimento; e assim foi.",
    "E viu Deus tudo quanto tinha feito, e eis que era muito bom; e foi a tarde e a manhã, o dia sexto."
  ],
  'PT-ave-GEN-1': [
    "No princípio, Deus criou o céu e a terra.",
    "A terra estava informe e vazia; as trevas cobriam o abismo e o Espírito de Deus pairava sobre as águas.",
    "Deus disse: 'Faça-se a luz!' E a luz foi feita.",
    "Deus viu que a luz era boa, e separou a luz das trevas.",
    "Deus chamou à luz DIA, e às trevas NOITE. Houve uma tarde e uma manhã: primeiro dia.",
    "Deus disse: 'Faça-se um firmamento entre as águas, e separe ele umas das outras'.",
    "Deus fez o firmamento e separou as águas que estavam debaixo do firmamento daquelas que estavam por cima.",
    "E assim se fez. Deus chamou ao firmamento CÉU. Houve uma tarde e uma manhã: segundo dia.",
    "Deus disse: 'Que as águas que estão debaixo do céu se reúnam num só lugar, e apareça o continente'. E assim se fez.",
    "Deus chamou ao continente TERRA, e à reunião das águas MARES. E Deus viu que isso era bom.",
    "Deus disse: 'Que a terra produza a verdura, a erva que dê semente, árvores frutíferas que dêem sobre a terra um fruto contendo sua semente, segundo a sua espécie'. E assim se fez.",
    "A terra produziu a verdura, uma erva que dava semente segundo a sua espécie, e árvores que davam fruto contendo sua semente, segundo a sua espécie. E Deus viu que isso era bom.",
    "Houve uma tarde e uma manhã: terceiro dia.",
    "Deus disse: 'Que haja luminares no firmamento do céu para separar o dia da noite, e que sirvam de sinais para marcar as épocas, os dias e os anos;",
    "e que sirvam de luminares no firmamento do céu para iluminar a terra'. E assim se fez.",
    "Deus fez os dois grandes luminares: o luminar maior para governar o dia, e o luminar menor para governar a noite; e fez também as estrelas.",
    "Deus colocou-os no firmamento do céu para iluminar a terra,",
    "para governar o dia e a noite, e separar a luz das trevas. E Deus viu que isso era bom.",
    "Houve uma tarde e uma manhã: quarto dia.",
    "Deus disse: 'Que as águas pululem de seres vivos, e voem aves sobre a terra, debaixo do firmamento do céu'.",
    "Deus criou os grandes monstros marinhos e todos os seres vivos que nadam em multidão nas águas, segundo as suas espécies, e todas as aves, segundo as suas espécies. E Deus viu que isso era bom.",
    "E Deus os abençoou: 'Frutificai – disse ele – e multiplicai-vos, e enchei as águas do mar, e que as aves se multipliquem sobre a terra'.",
    "Houve uma tarde e uma manhã: quinto dia.",
    "Deus disse: 'Que a terra produza seres vivos segundo a sua espécie: animais domésticos, répteis e animais selvagens, segundo a sua espécie'. E assim se fez.",
    "Deus fez os animais selvagens segundo a sua espécie, os animais domésticos segundo a sua espécie, e todos os répteis da terra segundo a sua espécie. E Deus viu que isso era bom.",
    "Então Deus disse: 'Façamos o homem à nossa imagem e semelhança. Que ele reine sobre os peixes do mar, sobre as aves do céu, sobre os animais domésticos e sobre toda a terra, e sobre todos os répteis que se arrastam sobre a terra'.",
    "Deus criou o homem à sua imagem; criou-o à imagem de Deus, criou o homem e a mulher.",
    "Deus os abençoou: 'Frutificai – disse ele – e multiplicai-vos, enchei a terra e submetei-a. Dominai sobre os peixes do mar, sobre as aves do céu e sobre todos os animais que se arrastam sobre a terra'.",
    "Deus disse: 'Eu vos dou todas as ervas que dão semente, que estão sobre toda a superfície da terra, e todas as árvores que dão frutos que dão semente: isso será vosso alimento.",
    "A todos os animais selvagens, a todas as aves do céu, e a tudo o que rasteja sobre a terra e que é animado de vida, eu dou todas as ervas verdes para comerem'. E assim se fez.",
    "Deus contemplou toda a sua obra, e viu que tudo era muito bom. Houve uma tarde e uma manhã: sexto dia."
  ],
  'PT-GEN-1': [
    "No princípio criou Deus o céu e a terra.",
    "E a terra era sem forma e vazia; e havia trevas sobre a face do abismo; e o Espírito de Deus se movia sobre a face das águas.",
    "E disse Deus: Haja luz; e houve luz.",
    "E viu Deus que era boa a luz; e fez Deus separação entre a luz e as trevas.",
    "E Deus chamou à luz Dia; e às trevas chamou Noite. E foi a tarde e a manhã, o dia primeiro.",
    "E disse Deus: Haja uma expansão no meio das águas, e haja separação entre águas e águas.",
    "E fez Deus a expansão, e fez separação entre as águas que estavam debaixo da expansão e as águas que estavam sobre a expansão; e assim foi.",
    "E chamou Deus à expansão Céus, e foi a tarde e a manhã, o dia segundo.",
    "E disse Deus: Ajuntem-se as águas debaixo dos céus num lugar; e apareça a porção seca; e assim foi.",
    "E chamou Deus à porção seca Terra; e ao ajuntamento das águas chamou Mares; e viu Deus que era bom.",
    "E disse Deus: Produza a terra erva verde, erva que dê semente, árvore frutífera que dê fruto segundo a sua espécie, cuja semente está nela sobre a terra; e assim foi.",
    "E a terra produziu erva, erva dando semente conforme a sua espécie, e a árvore frutífera, cuja semente está nela conforme a sua espécie; e viu Deus que era bom.",
    "E foi a tarde e a manhã, o dia terceiro.",
    "E disse Deus: Haja luminares na expansão dos céus, para haver separação entre o dia e a noite; e sejam eles para sinais e para tempos determinados e para dias e anos.",
    "E sejam para luminares na expansão dos céus, para iluminar a terra; e assim foi.",
    "E fez Deus os dois grandes luminares: o luminar maior para governar o dia, e o luminar menor para governar a noite; e fez as estrelas.",
    "E Deus os pôs na expansão dos céus para iluminar a terra,",
    "E para governar o dia e a noite, e para fazer separação entre a luz e as trevas; e viu Deus que era bom.",
    "E foi a tarde e a manhã, o dia quarto.",
    "E disse Deus: Produzam as águas abundantemente répteis de alma vivente; e voem as aves sobre a face da expansão dos céus.",
    "E Deus criou as grandes baleias, e todo o réptil de alma vivente que as águas abundantemente produziram conforme as suas espécies; e toda a ave de asas conforme a sua espécie; e viu Deus que era bom.",
    "E Deus os abençoou, dizendo: Frutificai e multiplicai-vos, e enchei as águas nos mares; e as aves se multipliquem na terra.",
    "E foi a tarde e a manhã, o dia quinto.",
    "E disse Deus: Produza a terra alma vivente conforme a sua espécie; gado, e répteis e feras da terra conforme a sua espécie; e assim foi.",
    "E fez Deus as feras da terra conforme a sua espécie, e o gado conforme a sua espécie, e todo o réptil da terra conforme a sua espécie; e viu Deus que era bom.",
    "E disse Deus: Façamos o homem à nossa imagem, conforme a nossa semelhança; e domine sobre os peixes do mar, e sobre as aves dos céus, e sobre o gado, e sobre toda a terra, e sobre todo o réptil que se move sobre a terra.",
    "E criou Deus o homem à sua imagem; à imagem de Deus o criou; homem e mulher os criou.",
    "E Deus os abençoou, e Deus lhes disse: Frutificai e multiplicai-vos, e enchei a terra, e sujeitai-a; e dominai sobre os peixes do mar e sobre as aves dos céus, e sobre todo o animal que se move sobre a terra.",
    "E disse Deus: Eis que vos tenho dado toda a erva que dê semente, que está sobre a face de toda a terra; e toda a árvore, em que há fruto que dê semente, ser-vos-á para mantimento.",
    "E a todo o animal da terra, e a toda a ave dos céus, e a todo o réptil da terra, em que há alma vivente, toda a erva verde será para mantimento; e assim foi.",
    "E viu Deus tudo quanto tinha feito, e eis que era muito bom; e foi a tarde e a manhã, o dia sexto."
  ],
  'PT-GEN-2': [
    "Assim os céus, a terra e todo o seu exército foram acabados.",
    "E havendo Deus acabado no dia sétimo a obra que fizera, descansou no sétimo dia de toda a sua obra, que tinha feito.",
    "E abençoou Deus o dia sétimo, e o santificou; porque nele descansou de toda a sua obra que Deus criara e fizera.",
    "Estas são as origens dos céus e da terra, quando foram criados; no dia em que o Senhor Deus fez a terra e os céus,",
    "E toda a planta do campo que ainda não estava na terra, e toda a erva do campo que ainda não brotava; porque ainda o Senhor Deus não tinha feito chover sobre a terra, e não havia homem para lavrar a terra.",
    "Um vapor, porém, subia da terra, e regava toda a face da terra.",
    "E formou o Senhor Deus o homem do pó da terra, e soprou em seus narizes o fôlego da vida; e o homem foi feito alma vivente.",
    "E plantou o Senhor Deus um jardim no Éden, do lado oriental; e pôs ali o homem que tinha formado.",
    "E o Senhor Deus fez brotar da terra toda a árvore agradável à vista, e boa para comida; e a árvore da vida no meio do jardim, e a árvore do conhecimento do bem e do mal.",
    "E saía um rio do Éden para regar o jardim; e dali se dividia e se tornava em quatro braços.",
    "O nome do primeiro é Pisom; este é o que rodeia toda a terra de Havilá, onde há ouro.",
    "E o ouro dessa terra é bom; ali há o bdélio, e a pedra sardônica.",
    "E o nome do segundo rio é Giom; este é o que rodeia toda a terra de Cuxe.",
    "E o nome do terceiro rio é Tigre; este é o que vai para o lado oriental da Assíria; e o quarto rio é o Eufrates.",
    "E tomou o Senhor Deus o homem, e o pôs no jardim do Éden para o lavrar e o guardar.",
    "E ordenou o Senhor Deus ao homem, dizendo: De toda a árvore do jardim comerás livremente,",
    "Mas da árvore do conhecimento do bem e do mal, dela não comerás; porque no dia em que dela comeres, certamente morrerás.",
    "E disse o Senhor Deus: Não é bom que o homem esteja só; far-lhe-ei uma ajudadora idônea para ele.",
    "Havendo, pois, o Senhor Deus formado da terra todo o animal do campo, e toda a ave dos céus, os trouxe a Adão, para este ver como lhes chamaria; e tudo o que Adão chamou a toda a alma vivente, isso foi o seu nome.",
    "E Adão pôs os nomes a todo o gado, e às aves dos céus, e a todo o animal do campo; mas para o homem não se achava ajudadora idônea.",
    "Então o Senhor Deus fez cair um sono pesado sobre Adão, e este adormeceu; e tomou uma das suas costelas, e cerrou a carne em seu lugar;",
    "E da costela que o Senhor Deus tomou do homem, formou uma mulher, e trouxe-a a Adão.",
    "E disse Adão: Esta é agora osso dos meus ossos, e carne da minha carne; esta será chamada mulher, porquanto do homem foi tomada.",
    "Portanto deixará o homem o seu pai e a sua mãe, e apegar-se-á à sua mulher, e serão ambos uma carne.",
    "E ambos estavam nus, o homem e a sua mulher; e não se envergonhavam."
  ],
  'PT-GEN-3': [
    "Ora, a serpente era mais astuta que todas as alimárias do campo que o SENHOR Deus tinha feito. E esta disse à mulher: É assim que Deus disse: Não comereis de toda a árvore do jardim?",
    "E disse a mulher à serpente: Do fruto das árvores do jardim comeremos,",
    "Mas do fruto da árvore que está no meio do jardim, disse Deus: Não comereis dele, nem nele tocareis para que não morrais.",
    "Então a serpente disse à mulher: Certamente não morrereis.",
    "Porque Deus sabe que no dia em que dele comerdes se abrirão os vossos olhos, e sereis como Deus, sabendo o bem e o mal.",
    "E viu a mulher que aquela árvore era boa para se comer, e agradável aos olhos, e árvore desejável para dar entendimento; tomou do seu fruto, e comeu, e deu também a seu marido, e ele comeu com ela.",
    "Então foram abertos os olhos de ambos, e conheceram que estavam nus; e coseram folhas de figueira, e fizeram para si aventais.",
    "E ouviram a voz do Senhor Deus, que passeava no jardim pela viração do dia; e esconderam-se Adão e sua mulher da presença do Senhor Deus, entre as árvores do jardim.",
    "E chamou o Senhor Deus a Adão, e disse-lhe: Onde estás?",
    "E ele disse: Ouvi a tua voz no jardim, e temi, porque estava nu, e escondi-me.",
    "E Deus disse: Quem te mostrou que estavas nu? Comeste tu da árvore de que te ordenei que não comesses?",
    "Então disse Adão: A mulher que me deste por companheira, ela me deu da árvore, e comi.",
    "E disse o Senhor Deus à mulher: Por que fizeste isto? E disse a mulher: A serpente me enganou, e eu comi.",
    "Então o Senhor Deus disse à serpente: Porquanto fizeste isto, maldita serás mais que toda a fera, e mais que todos os animais do campo; sobre o teu ventre andarás, e pó comerás todos os dias da tua vida.",
    "E porei inimizade entre ti e a mulher, e entre a tua semente e a sua semente; esta te ferirá a cabeça, e tu lhe ferirás o calcanhar.",
    "E à mulher disse: Multiplicarei grandemente a tua dor, e a tua conceição; com dor darás à luz filhos; e o teu desejo será para o teu marido, e ele te dominará.",
    "E a Adão disse: Porquanto deste ouvidos à voz de tua mulher, e comeste da árvore de que te ordenei, dizendo: Não comerás dela, maldita é a terra por causa de ti; com dor comerás dela todos os dias da tua vida.",
    "Espinhos, e cardos também, te produzirá; e comerás a erva do campo.",
    "No suor do teu rosto comerás o teu pão, até que te tornes à terra; porque dela foste tomado; porquanto és pó e em pó te tornarás.",
    "E chamou Adão o nome de sua mulher Eva; porquanto era a mãe de todos os viventes.",
    "E fez o Senhor Deus a Adão e à sua mulher túnicas de peles, e os vestiu.",
    "Então disse o Senhor Deus: Eis que o homem é como um de nós, sabendo o bem e o mal; ora, para que não estenda a sua mão, e tome também da árvore da vida, e coma e viva eternamente,",
    "O Senhor Deus, pois, o lançou fora do jardim do Éden, para lavrar a terra de que fora tomado.",
    "E havendo lançado fora o homem, pôs querubins ao oriente do jardim do Éden, e uma espada inflamada que andava ao redor, para guardar o caminho da árvore da vida."
  ],
  'EN-GEN-3': [
    "Now the serpent was more subtil than any beast of the field which the Lord God had made. And he said unto the woman, Yea, hath God said, Ye shall not eat of every tree of the garden?",
    "And the woman said unto the serpent, We may eat of the fruit of the trees of the garden:",
    "But of the fruit of the tree which is in the midst of the garden, God hath said, Ye shall not eat of it, neither shall ye touch it, lest ye die.",
    "And the serpent said unto the woman, Ye shall not surely die:",
    "For God doth know that in the day ye eat thereof, then your eyes shall be opened, and ye shall be as gods, knowing good and evil.",
    "And when the woman saw that the tree was good for food, and that it was pleasant to the eyes, and a tree to be desired to make one wise, she took of the fruit thereof, and did eat, and gave also unto her husband with her; and he did eat.",
    "And the eyes of them both were opened, and they knew that they were naked; and they sewed fig leaves together, and made themselves aprons.",
    "And they heard the voice of the Lord God walking in the garden in the cool of the day: and Adam and his wife hid themselves from the presence of the Lord God amongst the trees of the garden.",
    "And the Lord God called unto Adam, and said unto him, Where art thou?",
    "And he said, I heard thy voice in the garden, and I was afraid, because I was naked; and I hid myself.",
    "And he said, Who told thee that thou wast naked? Hast thou eaten of the tree, whereof I commanded thee that thou shouldest not eat?",
    "And the man said, The woman whom thou gavest to be with me, she gave me of the tree, and I did eat.",
    "And the Lord God said unto the woman, What is this that thou hast done? And the woman said, The serpent beguiled me, and I did eat.",
    "And the Lord God said unto the serpent, Because thou hast done this, thou art cursed above all cattle, and above every beast of the field; upon thy belly shalt thou go, and dust shalt thou eat all the days of thy life:",
    "And I will put enmity between thee and the woman, and between thy seed and her seed; it shall bruise thy head, and thou shalt bruise his heel.",
    "Unto the woman he said, I will greatly multiply thy sorrow and thy conception; in sorrow thou shalt bring forth children; and thy desire shall be to thy husband, and he shall rule over thee.",
    "And unto Adam he said, Because thou hast hearkened unto the voice of thy wife, and hast eaten of the tree, of which I commanded thee, saying, Thou shalt not eat of it: cursed is the ground for thy sake; in sorrow shalt thou eat of it all the days of thy life;",
    "Thorns also and thistles shall it bring forth to thee; and thou shalt eat the herb of the field;",
    "In the sweat of thy face shalt thou eat bread, till thou return unto the ground; for out of it wast thou taken: for dust thou art, and unto dust shalt thou return.",
    "And Adam called his wife's name Eve; because she was the mother of all living.",
    "Unto Adam also and to his wife did the Lord God make coats of skins, and clothed them.",
    "And the Lord God said, Behold, the man is become as one of us, to know good and evil: and now, lest he put forth his hand, and take also of the tree of life, and eat, and live for ever:",
    "Therefore the Lord God sent him forth from the garden of Eden, to till the ground from whence he was taken.",
    "So he drove out the man; and he placed at the east of the garden of Eden Cherubims, and a flaming sword which turned every way, to keep the way of the tree of life."
  ],
  'PT-ENOQUE-1': [
    "Palavras de bênção de Enoque, com as quais abençoou os eleitos e justos, que viverão no dia da tribulação, quando todos os ímpios e impiedosos serão removidos.",
    "E ele tomou a sua parábola e disse - Enoque, um homem justo, cujos olhos foram abertos por Deus, viu a visão do Santo nos céus, que os anjos me mostraram, e deles ouvi tudo, e deles entendi o que vi, mas não para esta geração, mas para uma geração remota que está por vir.",
    "Sobre os eleitos eu falei, e conversei sobre eles com o Santo e Grande que virá do sua habitação, o Deus do mundo.",
    "E dali ele marchará sobre o Monte Sinai, e aparecerá no seu acampamento, e aparecerá na força do seu poder desde o céu dos céus.",
    "E todos temerão, e os Vigilantes tremerão, e grande temor e tremor se apoderarão deles até os confins da terra."
  ],
  'PT-TOME-1': [
    "Estas são as palavras secretas que Jesus, o Vivo, proferiu e que Dídimo Judas Tomé escreveu.",
    "E ele disse: 'Quem encontrar a interpretação destas palavras não provará a morte'.",
    "Jesus disse: 'Aquele que busca não cesse de buscar até encontrar; e quando encontrar ficará perturbado; e ao perturbar-se ficará maravilhado, e reinará sobre o Todo'.",
    "Jesus disse: 'Se aqueles que vos guiam vos disserem: 'Vede, o Reino está no céu', então as aves do céu vos precederão. Se vos disserem: 'Está no mar', então os peixes vos precederão'.",
    "Mas o Reino está dentro de vós e fora de vós."
  ],

  // English Content
  'EN-niv-GEN-1': [
    "In the beginning God created the heavens and the earth.",
    "Now the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters.",
    "And God said, “Let there be light,” and there was light.",
    "God saw that the light was good, and he separated the light from the darkness.",
    "God called the light “day,” and the darkness he called “night.” And there was evening, and there was morning—the first day.",
    "And God said, “Let there be a vault between the waters to separate water from water.”",
    "So God made the vault and separated the water under the vault from the water above it. And it was so.",
    "God called the vault “sky.” And there was evening, and there was morning—the second day.",
    "And God said, “Let the water under the sky be gathered to one place, and let dry ground appear.” And it was so.",
    "God called the dry ground “land,” and the gathered waters he called “seas.” And God saw that it was good.",
    "Then God said, “Let the land produce vegetation: seed-bearing plants and trees on the land that bear fruit with seed in it, according to their various kinds.” And it was so.",
    "The land produced vegetation: plants bearing seed according to their kinds and trees bearing fruit with seed in it according to their kinds. And God saw that it was good.",
    "And there was evening, and there was morning—the third day.",
    "And God said, “Let there be lights in the vault of the sky to separate the day from the night, and let them serve as signs to mark sacred times, and days and years,",
    "and let them be lights in the vault of the sky to give light on the earth.” And it was so.",
    "God made two great lights—the greater light to govern the day and the lesser light to govern the night. He also made the stars.",
    "God set them in the vault of the sky to give light on the earth,",
    "to govern the day and the night, and to separate light from darkness. And God saw that it was good.",
    "And there was evening, and there was morning—the fourth day.",
    "And God said, “Let the water teem with living creatures, and let birds fly above the earth across the vault of the sky.”",
    "So God created the great creatures of the sea and every living thing with which the water teems and that moves about in it, according to their kinds, and every winged bird according to its kind. And God saw that it was good.",
    "God blessed them and said, “Be fruitful and increase in number and fill the water in the seas, and let the birds increase on the earth.”",
    "And there was evening, and there was morning—the fifth day.",
    "And God said, “Let the land produce living creatures according to their kinds: the livestock, the creatures that move along the ground, and the wild animals, each according to its kind.” And it was so.",
    "God made the wild animals according to their kinds, the livestock according to their kinds, and all the creatures that move along the ground according to their kinds. And God saw that it was good.",
    "Then God said, “Let us make mankind in our image, in our likeness, so that they may rule over the fish in the sea and the birds in the sky, over the livestock and all the wild animals, and over all the creatures that move along the ground.”",
    "So God created mankind in his own image, in the image of God he created them; male and female he created them.",
    "God blessed them and said to them, “Be fruitful and increase in number; fill the earth and subdue it. Rule over the fish in the sea and the birds in the sky and over every living creature that moves on the ground.”",
    "Then God said, “I give you every seed-bearing plant on the face of the whole earth and every tree that has fruit with seed in it. They will be yours for food.",
    "And to all the beasts of the earth and all the birds in the sky and all the creatures that move along the ground—everything that has the breath of life in it—I give every green plant for food.” And it was so.",
    "God saw all that he had made, and it was very good. And there was evening, and there was morning—the sixth day."
  ],
  'EN-kjv-GEN-1': [
    "In the beginning God created the heaven and the earth.",
    "And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.",
    "And God said, Let there be light: and there was light.",
    "And God saw the light, that it was good: and God divided the light from the darkness.",
    "And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day.",
    "And God said, Let there be a firmament in the midst of the waters, and let it divide the waters from the waters.",
    "And God made the firmament, and divided the waters which were under the firmament from the waters which were above the firmament: and it was so.",
    "And God called the firmament Heaven. And the evening and the morning were the second day.",
    "And God said, Let the waters under the heaven be gathered together unto one place, and let the dry land appear: and it was so.",
    "And God called the dry land Earth; and the gathering together of the waters called he Seas: and God saw that it was good.",
    "And God said, Let the earth bring forth grass, the herb yielding seed, and the fruit tree yielding fruit after his kind, whose seed is in itself, upon the earth: and it was so.",
    "And the earth brought forth grass, and herb yielding seed after his kind, and the tree yielding fruit, whose seed was in itself, after his kind: and God saw that it was good.",
    "And the evening and the morning were the third day.",
    "And God said, Let there be lights in the firmament of the heaven to divide the day from the night; and let them be for signs, and for seasons, and for days, and years:",
    "And let them be for lights in the firmament of the heaven to give light upon the earth: and it was so.",
    "And God made two great lights; the greater light to rule the day, and the lesser light to rule the night: he made the stars also.",
    "And God set them in the firmament of the heaven to give light upon the earth,",
    "And to rule over the day and over the night, and to divide the light from the darkness: and God saw that it was good.",
    "And the evening and the morning were the fourth day.",
    "And God said, Let the waters bring forth abundantly the moving creature that hath life, and fowl that may fly above the earth in the open firmament of heaven.",
    "And God created great whales, and every living creature that moveth, which the waters brought forth abundantly, after their kind, and every winged fowl after his kind: and God saw that it was good.",
    "And God blessed them, saying, Be fruitful, and multiply, and fill the waters in the seas, and let fowl multiply in the earth.",
    "And the evening and the morning were the fifth day.",
    "And God said, Let the earth bring forth the living creature after his kind, cattle, and creeping thing, and beast of the earth after his kind: and it was so.",
    "And God made the beast of the earth after his kind, and cattle after their kind, and every thing that creepeth upon the earth after his kind: and God saw that it was good.",
    "And God said, Let us make man in our image, after our likeness: and let them have dominion over the fish of the sea, and over the fowl of the air, and over the cattle, and over all the earth, and over every creeping thing that creepeth upon the earth.",
    "So God created man in his own image, in the image of God created he him; male and female created he them.",
    "And God blessed them, and God said unto them, Be fruitful, and multiply, and replenish the earth, and subdue it: and have dominion over the fish of the sea, and over the fowl of the air, and over every living thing that moveth upon the earth.",
    "And God said, Behold, I have given you every herb bearing seed, which is upon the face of all the earth, and every tree, in the which is the fruit of a tree yielding seed; to you it shall be for meat.",
    "And to every beast of the earth, and to every fowl of the air, and to every thing that creepeth upon the earth, wherein there is life, I have given every green herb for meat: and it was so.",
    "And God saw every thing that he had made, and, behold, it was very good. And the evening and the morning were the sixth day."
  ],
  'EN-GEN-1': [
    "In the beginning God created the heaven and the earth.",
    "And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.",
    "And God said, Let there be light: and there was light.",
    "And God saw the light, that it was good: and God divided the light from the darkness.",
    "And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day.",
    "And God said, Let there be a firmament in the midst of the waters, and let it divide the waters from the waters.",
    "And God made the firmament, and divided the waters which were under the firmament from the waters which were above the firmament: and it was so.",
    "And God called the firmament Heaven. And the evening and the morning were the second day.",
    "And God said, Let the waters under the heaven be gathered together unto one place, and let the dry land appear: and it was so.",
    "And God called the dry land Earth; and the gathering together of the waters called he Seas: and God saw that it was good.",
    "And God said, Let the earth bring forth grass, the herb yielding seed, and the fruit tree yielding fruit after his kind, whose seed is in itself, upon the earth: and it was so.",
    "And the earth brought forth grass, and herb yielding seed after his kind, and the tree yielding fruit, whose seed was in itself, after his kind: and God saw that it was good.",
    "And the evening and the morning were the third day.",
    "And God said, Let there be lights in the firmament of the heaven to divide the day from the night; and let them be for signs, and for seasons, and for days, and years:",
    "And let them be for lights in the firmament of the heaven to give light upon the earth: and it was so.",
    "And God made two great lights; the greater light to rule the day, and the lesser light to rule the night: he made the stars also.",
    "And God set them in the firmament of the heaven to give light upon the earth,",
    "And to rule over the day and over the night, and to divide the light from the darkness: and God saw that it was good.",
    "And the evening and the morning were the fourth day.",
    "And God said, Let the waters bring forth abundantly the moving creature that hath life, and fowl that may fly above the earth in the open firmament of heaven.",
    "And God created great whales, and every living creature that moveth, which the waters brought forth abundantly, after their kind, and every winged fowl after his kind: and God saw that it was good.",
    "And God blessed them, saying, Be fruitful, and multiply, and fill the waters in the seas, and let fowl multiply in the earth.",
    "And the evening and the morning were the fifth day.",
    "And God said, Let the earth bring forth the living creature after his kind, cattle, and creeping thing, and beast of the earth after his kind: and it was so.",
    "And God made the beast of the earth after his kind, and cattle after their kind, and every thing that creepeth upon the earth after his kind: and God saw that it was good.",
    "And God said, Let us make man in our image, after our likeness: and let them have dominion over the fish of the sea, and over the fowl of the air, and over the cattle, and over all the earth, and over every creeping thing that creepeth upon the earth.",
    "So God created man in his own image, in the image of God created he him; male and female created he them.",
    "And God blessed them, and God said unto them, Be fruitful, and multiply, and replenish the earth, and subdue it: and have dominion over the fish of the sea, and over the fowl of the air, and over every living thing that moveth upon the earth.",
    "And God said, Behold, I have given you every herb bearing seed, which is upon the face of all the earth, and every tree, in the which is the fruit of a tree yielding seed; to you it shall be for meat.",
    "And to every beast of the earth, and to every fowl of the air, and to every thing that creepeth upon the earth, wherein there is life, I have given every green herb for meat: and it was so.",
    "And God saw every thing that he had made, and, behold, it was very good. And the evening and the morning were the sixth day."
  ],
  'EN-GEN-2': [
    "Thus the heavens and the earth were finished, and all the host of them.",
    "And on the seventh day God ended his work which he had made; and he rested on the seventh day from all his work which he had made.",
    "And God blessed the seventh day, and sanctified it: because that in it he had rested from all his work which God created and made.",
    "These are the generations of the heavens and of the earth when they were created, in the day that the Lord God made the earth and the heavens,",
    "And every plant of the field before it was in the earth, and every herb of the field before it grew: for the Lord God had not caused it to rain upon the earth, and there was not a man to till the ground.",
    "But there went up a mist from the earth, and watered the whole face of the ground.",
    "And the Lord God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul.",
    "And the Lord God planted a garden eastward in Eden; and there he put the man whom he had formed.",
    "And out of the ground made the Lord God to grow every tree that is pleasant to the sight, and good for food; the tree of life also in the midst of the garden, and the tree of knowledge of good and evil.",
    "And a river went out of Eden to water the garden; and from thence it was parted, and became into four heads.",
    "The name of the first is Pison: that is it which compasseth the whole land of Havilah, where there is gold;",
    "And the gold of that land is good: there is bdellium and the onyx stone.",
    "And the name of the second river is Gihon: the same is it that compasseth the whole land of Ethiopia.",
    "And the name of the third river is Hiddekel: that is it which goeth toward the east of Assyria. And the fourth river is Euphrates.",
    "And the Lord God took the man, and put him into the garden of Eden to dress it and to keep it.",
    "And the Lord God commanded the man, saying, Of every tree of the garden thou mayest freely eat:",
    "But of the tree of the knowledge of good and evil, thou shalt not eat of it: for in the day that thou eatest thereof thou shalt surely die.",
    "And the Lord God said, It is not good that the man should be alone; I will make him an help meet for him.",
    "And out of the ground the Lord God formed every beast of the field, and every fowl of the air; and brought them unto Adam to see what he would call them: and whatsoever Adam called every living creature, that was the name thereof.",
    "And Adam gave names to all cattle, and to the fowl of the air, and to every beast of the field; but for Adam there was not found an help meet for him.",
    "And the Lord God caused a deep sleep to fall upon Adam, and he slept: and he took one of his ribs, and closed up the flesh instead thereof;",
    "And the rib, which the Lord God had taken from man, made he a woman, and brought her unto the man.",
    "And Adam said, This is now bone of my bones, and flesh of my flesh: she shall be called Woman, because she was taken out of Man.",
    "Therefore shall a man leave his father and his mother, and shall cleave unto his wife: and they shall be one flesh.",
    "And they were both naked, the man and his wife, and were not ashamed."
  ],
  'EN-ENOCH-1': [
    "The words of the blessing of Enoch, wherewith he blessed the elect and righteous, who will be living in the day of tribulation, when all the wicked and godless are to be removed.",
    "And he took up his parable and said - Enoch a righteous man, whose eyes were opened by God, saw the vision of the Holy One in the heavens, which the angels showed me, and from them I heard everything, and from them I understood as I saw, but not for this generation, but for a remote one which is for to come.",
    "Concerning the elect I said, and took up my parable concerning them: The Holy Great One will come forth from His dwelling,",
    "And the Eternal God will tread upon the earth, (even) on Mount Sinai, [And appear from His camp] And appear in the strength of His might from the heaven of heavens.",
    "And all shall be smitten with fear And the Watchers shall quake, And great fear and trembling shall seize them unto the ends of the earth."
  ],
  'EN-THOMAS-1': [
    "These are the secret sayings which the living Jesus spoke and which Didymos Judas Thomas wrote down.",
    "And he said, 'Whoever finds the interpretation of these sayings will not experience death.'",
    "Jesus said, 'Let him who seeks continue seeking until he finds. When he finds, he will become troubled. When he becomes troubled, he will be astonished, and he will rule over the All.'",
    "Jesus said, 'If those who lead you say to you, 'See, the Kingdom is in the sky,' then the birds of the sky will precede you. If they say to you, 'It is in the sea,' then the fish will precede you.'",
    "Rather, the Kingdom is inside of you, and it is outside of you."
  ],
  'PT-MARIA-1': [
    "O Evangelho de Maria. ... O Salvador disse: 'A paz esteja convosco. Recebei a minha paz. Cuidai para que ninguém vos desencaminhe dizendo: 'Vede aqui' ou 'Vede ali'. Pois o Filho do Homem está dentro de vós.",
    "Segui-o! Aqueles que o procuram o encontrarão. Ide, pois, e pregai o evangelho do Reino.",
    "Não imponhais regras além das que eu vos dei, e não deis lei como o legislador, para que não sejais dominados por ela'.",
    "Depois de dizer isso, ele partiu. Mas eles estavam tristes. Choravam muito, dizendo: 'Como iremos aos gentios e pregaremos o evangelho do Reino do Filho do Homem? Se eles não o pouparam, como nos pouparão?'",
    "Então Maria levantou-se, saudou a todos e disse a seus irmãos: 'Não choreis e não vos entristeçais, nem hesiteis. Pois a sua graça estará inteiramente convosco e vos protegerá'."
  ],
  'EN-MARY-1': [
    "The Gospel of Mary. ... The Savior said, 'Peace be with you. Receive my peace to yourselves. Beware that no one lead you astray saying Lo here or lo there! For the Son of Man is within you.",
    "Follow after Him! Those who seek Him will find Him. Go then and preach the gospel of the Kingdom.",
    "Do not lay down any rules beyond what I appointed you, and do not give a law like the lawgiver lest you be constrained by it.'",
    "When He said this He departed. But they were grieved. They wept greatly, saying, 'How shall we go to the Gentiles and preach the gospel of the Kingdom of the Son of Man? If they did not spare Him, how will they spare us?'",
    "Then Mary stood up, greeted them all, and said to her brethren, 'Do not weep and do not grieve nor be irresolute, for His grace will be entirely with you and will protect you'."
  ],
  'PT-FILIPE-1': [
    "Um hebreu faz outro hebreu, e tal pessoa é chamada de prosélito. Mas um prosélito não faz outro prosélito.",
    "Aqueles que são como nós e os outros são de origem diferente... O escravo procura apenas ser livre, mas não busca a propriedade de seu senhor.",
    "A verdade é uma e muitas, para o nosso bem, para nos ensinar sobre o Um através do amor de muitos.",
    "A luz e as trevas, a vida e a morte, a direita e a esquerda, são irmãos uns dos outros. Eles são inseparáveis.",
    "Por isso nem o bom é bom, nem o mau é mau, nem a vida é vida, nem a morte é morte. Por isso cada um se dissolverá em sua origem original."
  ],
  'EN-PHILIP-1': [
    "A Hebrew makes another Hebrew, and such a person is called a proselyte. But a proselyte does not make another proselyte.",
    "Those who are just like us and the others are of a different origin... The slave seeks only to be free, but he does not seek after the estate of his master.",
    "Truth is one and many, for our sakes, to teach us about the One through the love of the many.",
    "Light and darkness, life and death, right and left, are brothers of one another. They are inseparable.",
    "Because of this neither is the good good, nor the evil evil, nor is life life, nor death death. For this reason each will dissolve into its original origin."
  ],
  'PT-JHN-1': [
    "No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.",
    "Ele estava no princípio com Deus.",
    "Todas as coisas foram feitas por ele, e sem ele nada do que foi feito se fez.",
    "Nele estava a vida, e a vida era a luz dos homens.",
    "E a luz resplandece nas trevas, e as trevas não a compreenderam.",
    "Houve um homem enviado de Deus, cujo nome era João.",
    "Este veio para testemunho, para que testificasse da luz, para que todos cressem por ele.",
    "Não era ele a luz, mas para que testificasse da luz.",
    "Ali estava a luz verdadeira, que ilumina a todo o homem que vem ao mundo.",
    "Estava no mundo, e o mundo foi feito por ele, e o mundo não o conheceu.",
    "Veio para o que era seu, e os seus não o receberam.",
    "Mas, a todos quantos o receberam, deu-lhes o poder de serem feitos filhos de Deus, aos que creem no seu nome;",
    "Os quais não nasceram do sangue, nem da vontade da carne, nem da vontade do homem, mas de Deus.",
    "E o Verbo se fez carne, e habitou entre nós, e vimos a sua glória, como a glória do unigênito do Pai, cheio de graça e de verdade."
  ],
  'EN-JHN-1': [
    "In the beginning was the Word, and the Word was with God, and the Word was God.",
    "The same was in the beginning with God.",
    "All things were made by him; and without him was not any thing made that was made.",
    "In him was life; and the life was the light of men.",
    "And the light shineth in darkness; and the darkness comprehended it not.",
    "There was a man sent from God, whose name was John.",
    "The same came for a witness, to bear witness of the Light, that all men through him might believe.",
    "He was not that Light, but was sent to bear witness of that Light.",
    "That was the true Light, which lighteth every man that cometh into the world.",
    "He was in the world, and the world was made by him, and the world knew him not.",
    "He came unto his own, and his own received him not.",
    "But as many as received him, to them gave he power to become the sons of God, even to them that believe on his name:",
    "Which were born, not of blood, nor of the will of the flesh, nor of the will of man, but of God.",
    "And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth."
  ],
  'PT-EGIPCIOS-1': [
    "O livro sagrado do grande Espírito invisível. O Pai cujo nome não pode ser pronunciado, aquele que veio das alturas da perfeição, a luz da luz das regiões do silêncio.",
    "A luz da providência e o Pai do silêncio, a luz da palavra e da verdade, a luz das incorruptibilidades, a luz infinita, a radiação dos éons da luz.",
    "Três poderes vieram dele: o Pai, a Mãe e o Filho, o silêncio vivo, a fonte do Espírito Santo, a fonte de tudo.",
    "Eles louvaram o grande Espírito invisível e o seu Cristo masculino-feminino, que foi gerado.",
    "E o grande Seth, filho do homem incorruptível, louvou o grande Espírito invisível."
  ],
  'EN-EGYPTIANS-1': [
    "The holy book of the Great Invisible Spirit. The Father whose name cannot be uttered, he who came forth from the heights of the perfection, the light of the light of the regions of silence.",
    "The light of the providence and the Father of the silence, the light of the word and the truth, the light of the incorruptibilities, the infinite light, the radiance from the aeons of light.",
    "Three powers came forth from him: the Father, the Mother, and the Son, the living silence, the source of the Holy Spirit, the source of the all.",
    "They praised the great invisible Spirit and his male-female Christ who was begotten.",
    "And the great Seth, the son of the incorruptible man, praised the great invisible Spirit."
  ],
  'PT-VERDADE-1': [
    "O Evangelho da Verdade é alegria para aqueles que receberam do Pai da Verdade a graça de conhecê-lo, através do poder do Verbo que veio do Pleroma.",
    "Aquele que está no pensamento e na mente do Pai, aquele que é chamado 'o Salvador', pois esse é o nome da obra que ele deve realizar para a redenção daqueles que não conheceram o Pai.",
    "Pois o nome do Evangelho é a manifestação da esperança, sendo a descoberta para aqueles que buscam aquele que é.",
    "Quando a totalidade andava à procura daquele de quem emanou - e a totalidade estava dentro dele, o incompreensível, o inconcebível, aquele que é superior a todo pensamento.",
    "A ignorância a respeito do Pai trouxe angústia e terror; e a angústia cresceu como uma névoa, de modo que ninguém podia ver."
  ],
  'EN-TRUTH-1': [
    "The Gospel of Truth is joy for those who have received from the Father of Truth the grace of knowing him, through the power of the Word that came forth from the Pleroma.",
    "He who is in the thought and the mind of the Father, who is addressed as 'the Savior', for that is the name of the work which he is to perform for the redemption of those who were ignorant of the Father.",
    "For the name of the Gospel is the manifestation of hope, being the discovery for those who search for him.",
    "When the totality went about searching for the one from whom they had come forth - and the totality was inside of him, the incomprehensible, the inconceivable, the one who is superior to every thought.",
    "Ignorance of the Father brought about anguish and terror; and the anguish grew solid like a fog, so that no one was able to see."
  ],
  'PT-PISTIS-1': [
    "Aconteceu que, quando Jesus ressuscitou dos mortos, passou onze anos discursando com seus discípulos e instruindo-os apenas até as regiões do primeiro mandamento e até as regiões do primeiro mistério.",
    "Aquele que está dentro do véu, dentro do primeiro mandamento, que é o vigésimo quarto mistério fora e abaixo - aqueles que estão no segundo espaço do Primeiro Mistério, que é antes de todo mistério - o Pai na forma de pomba.",
    "E Jesus disse aos seus discípulos: 'Eu vim daquela Primeira Luz Infinita, e para lá eu vou'.",
    "E aconteceu, no décimo quinto dia da lua no mês de Tybi, quando a lua estava cheia, que o sol saiu em seu curso, e uma grande força de luz desceu sobre Jesus.",
    "E os discípulos não viram Jesus por causa da grande luz em que ele estava, pois seus olhos foram cegados pelos grandes raios de luz."
  ],
  'EN-PISTIS-1': [
    "It came to pass, when Jesus had risen from the dead, that he passed eleven years discoursing with his disciples, and instructing them only up to the regions of the first commandment and up to the regions of the first mystery.",
    "That within the veil, within the first commandment, which is the four-and-twentieth mystery without and below - those which are in the second space of the First Mystery, which is before all mysteries - the Father in the form of a dove.",
    "And Jesus said to his disciples: 'I am come from that First Infinite Light, and thither I go'.",
    "And it came to pass, on the fifteenth day of the moon in the month Tybi, when the moon was full, that the sun came forth in his going, and there came forth a great power of light down over Jesus.",
    "And the disciples saw not Jesus because of the great light in which he was, for their eyes were blinded by the great rays of light."
  ],
  'PT-JUDAS-1': [
    "O relato secreto da revelação que Jesus falou em conversa com Judas Iscariotes durante uma semana, três dias antes de celebrar a Páscoa.",
    "Quando Jesus apareceu na terra, ele realizou milagres e grandes maravilhas para a salvação da humanidade.",
    "E como alguns andavam no caminho da justiça enquanto outros andavam em suas transgressões, os doze discípulos foram chamados.",
    "Ele começou a falar com eles sobre os mistérios além do mundo e o que aconteceria no fim.",
    "Muitas vezes ele não aparecia aos seus discípulos como ele mesmo, mas era encontrado entre eles como uma criança."
  ],
  'EN-JUDAS-1': [
    "The secret account of the revelation that Jesus spoke in conversation with Judas Iscariot during a week three days before he celebrated Passover.",
    "When Jesus appeared on earth, he performed miracles and great wonders for the salvation of humanity.",
    "And since some walked in the way of righteousness while others walked in their transgressions, the twelve disciples were called.",
    "He began to speak with them about the mysteries beyond the world and what would take place at the end.",
    "Often he did not appear to his disciples as himself, but was found among them as a child."
  ],
  'PT-KEBRA-1': [
    "A glória dos reis. A interpretação e explicação das 318 palavras dos padres ortodoxos sobre a grandeza e glória da Casa de Davi.",
    "Nós cremos no Pai, e no Filho, e no Espírito Santo. Cremos na ressurreição da carne e na vida eterna.",
    "E agora começamos a escrever sobre a glória dos Reis e a grandeza da Etiópia.",
    "A Rainha de Sabá ouviu falar da fama de Salomão e veio a Jerusalém para testá-lo com enigmas.",
    "E Salomão respondeu a todas as suas perguntas; nada foi difícil demais para o rei explicar a ela."
  ],
  'EN-KEBRA-1': [
    "The Glory of the Kings. The interpretation and explanation of the 318 orthodox fathers concerning the greatness and glory of the House of David.",
    "We believe in the Father, and in the Son, and in the Holy Spirit. We believe in the resurrection of the flesh and in the life eternal.",
    "And now we begin to write concerning the glory of the Kings and the greatness of Ethiopia.",
    "The Queen of Sheba heard of the fame of Solomon and came to Jerusalem to test him with hard questions.",
    "And Solomon answered all her questions; nothing was too hard for the king to explain to her."
  ],
  'PT-JUBILEUS-1': [
    "E aconteceu no primeiro ano do êxodo dos filhos de Israel do Egito, no terceiro mês, no décimo sexto dia do mês, que Deus falou a Moisés, dizendo: 'Sobe a mim no monte, e dar-te-ei as duas tábuas de pedra da lei e do mandamento'.",
    "E Moisés subiu ao monte de Deus, e a glória do Senhor habitou sobre o monte Sinai, e a nuvem o cobriu por seis dias.",
    "E o anjo da presença falou a Moisés segundo a palavra do Senhor, dizendo: 'Escreve a história completa da criação, como em seis dias o Senhor Deus terminou todas as suas obras'.",
    "E ele deu a Moisés as tábuas da divisão dos anos, desde o dia da criação até o dia da nova criação.",
    "E Moisés esteve no monte quarenta dias e quarenta noites, e o Senhor lhe mostrou o passado e o futuro."
  ],
  'EN-JUBILEES-1': [
    "And it came to pass in the first year of the exodus of the children of Israel out of Egypt, in the third month, on the sixteenth day of the month, that God spake to Moses, saying: 'Come up to Me on the Mount, and I will give thee two tables of stone of the law and of the commandment'.",
    "And Moses went up into the mount of God, and the glory of the Lord abode on Mount Sinai, and the cloud overshadowed it six days.",
    "And the angel of the presence spake to Moses according to the word of the Lord, saying: 'Write the complete history of the creation, how in six days the Lord God finished all His works'.",
    "And He gave to Moses the tables of the divisions of the years, from the day of the creation until the day of the new creation.",
    "And Moses was on the Mount forty days and forty nights, and the Lord showed him the past and the future."
  ]
};

const COLORS = [
  { id: 'yellow', bg: 'bg-yellow-200 dark:bg-yellow-900/60', border: 'border-yellow-400' },
  { id: 'green', bg: 'bg-emerald-200 dark:bg-emerald-900/60', border: 'border-emerald-400' },
  { id: 'blue', bg: 'bg-blue-200 dark:bg-blue-900/60', border: 'border-blue-400' },
  { id: 'pink', bg: 'bg-pink-200 dark:bg-pink-900/60', border: 'border-pink-400' },
];

interface Highlight {
  id: string;
  verseIndex: number;
  start: number;
  end: number;
  text: string;
  colorId: string;
  name: string;
}

interface SelectionState {
  verseIndex: number;
  start: number;
  end: number;
  text: string;
  rect: DOMRect;
}

export default function BibleReader({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [language, setLanguage] = useState<Language>('PT');
  const [canon, setCanon] = useState<Canon>('PROTESTANT');
  const [version, setVersion] = useState<string>('');
  const [chapter, setChapter] = useState(1);
  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [currentSelection, setCurrentSelection] = useState<SelectionState | null>(null);
  const [highlightName, setHighlightName] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0].id);
  const [currentVerses, setCurrentVerses] = useState<string[]>([]);
  const [bookTitle, setBookTitle] = useState('Gênesis 1');
  const [isLoading, setIsLoading] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<{ reference: string; text: string }[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);


  const [viewMode, setViewMode] = useState<'books' | 'chapters' | 'verses' | 'reader'>('books');
  const [selectedBook, setSelectedBook] = useState<{ id: string; name: string; chapters: number } | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  const handleBookSelect = (book: { id: string; name: string; chapters: number }) => {
    setSelectedBook(book);
    setViewMode('chapters');
  };

  const handleChapterSelect = (chap: number) => {
    setSelectedChapter(chap);
    setChapter(chap);
    setViewMode('verses');
  };

  const handleVerseSelect = (verse: number) => {
    // In a real app, we would scroll to the verse. For now, just go to reader.
    setViewMode('reader');
    // Optional: Implement scroll to verse logic here or in useEffect
  };

  const handleBack = () => {
    if (viewMode === 'reader') {
      setViewMode('verses');
    } else if (viewMode === 'verses') {
      setViewMode('chapters');
    } else if (viewMode === 'chapters') {
      setViewMode('books');
      setSelectedBook(null);
    }
  };

  const handleSpeakChapter = () => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      } else {
        // Cancel any previous speech
        window.speechSynthesis.cancel();
        
        const textToRead = `${bookTitle}. ${currentVerses.join(' ')}`;
        const utterance = new SpeechSynthesisUtterance(textToRead);
        utterance.lang = language === 'PT' ? 'pt-BR' : 'en-US';
        utterance.rate = 0.9; // Slightly slower for better comprehension
        
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
      }
    } else {
      alert('Seu navegador não suporta síntese de voz.');
    }
  };

  // Stop speaking when component unmounts or content changes
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [chapter, language, canon, version]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    if (term.length < 3) {
      setSearchResults([]);
      return;
    }

    const results: { reference: string; text: string }[] = [];
    Object.entries(BIBLE_CONTENT).forEach(([key, verses]) => {
      // key format: LANG-BOOK-CHAPTER or LANG-VERSION-BOOK-CHAPTER
      const parts = key.split('-');
      let lang, book, chap;

      if (parts.length === 3) {
        [lang, book, chap] = parts;
      } else if (parts.length === 4) {
        [lang, , book, chap] = parts;
      } else {
        return;
      }

      if (lang !== language) return; // Only search current language

      verses.forEach((verse, index) => {
        if (verse.toLowerCase().includes(term.toLowerCase())) {
          results.push({
            reference: `${book} ${chap}:${index + 1}`,
            text: verse
          });
        }
      });
    });
    setSearchResults(results);
  };


  // Initialize version when canon/language changes
  useEffect(() => {
    const defaultVersion = BIBLE_DATA[canon][language][0].id;
    setVersion(defaultVersion);
    setChapter(1); // Reset chapter on canon/language change
    // Reset selection when canon changes
    setSelectedBook(null);
    setSelectedChapter(null);
    setViewMode('books');
  }, [canon, language]);

  // Update content based on selection
  useEffect(() => {
    if (viewMode !== 'reader') return;

    setIsLoading(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Simulate network delay for realism
    const timer = setTimeout(() => {
      let contentKey = `${language}-${version}-GEN-${chapter}`; // Default fallback with version
      let title = '';

      if (selectedBook) {
        // Try to construct key from selected book
        contentKey = `${language}-${version}-${selectedBook.id}-${chapter}`;
        title = `${selectedBook.name} ${chapter}`;
      } else {
        // Fallback logic if no book selected (shouldn't happen in reader mode ideally)
        if (canon === 'ETHIOPIAN') {
          contentKey = `${language}-${version}-ENOQUE-${chapter}`;
          if (language === 'EN') contentKey = `EN-${version}-ENOCH-${chapter}`;
          title = language === 'PT' ? `Livro de Enoque ${chapter}` : `Book of Enoch ${chapter}`;
        } else if (canon === 'GNOSTIC') {
          contentKey = `${language}-${version}-TOME-${chapter}`;
          if (language === 'EN') contentKey = `EN-${version}-THOMAS-${chapter}`;
          title = language === 'PT' ? `Evangelho de Tomé` : `Gospel of Thomas`;
        } else if (canon === 'TORAH') {
          contentKey = `${language}-${version}-GEN-${chapter}`;
          title = language === 'PT' ? `Bereshit (Gênesis) ${chapter}` : `Bereshit (Genesis) ${chapter}`;
        } else {
          contentKey = `${language}-${version}-GEN-${chapter}`;
          title = language === 'PT' ? `Gênesis ${chapter}` : `Genesis ${chapter}`;
        }
      }
      
      setBookTitle(title);

      // Try specific version content first, then generic language-book-chapter, then generic fallback
      let verses = BIBLE_CONTENT[contentKey] || 
                     BIBLE_CONTENT[`${language}-${selectedBook?.id || 'GEN'}-${chapter}`];
      
      if (!verses) {
        // Only fallback to GEN-1 if we are actually on GEN-1 or initial load
        if ((selectedBook?.id === 'GEN' || (!selectedBook && chapter === 1)) && language === 'PT') {
           verses = BIBLE_CONTENT['PT-GEN-1'];
        } else if ((selectedBook?.id === 'GEN' || (!selectedBook && chapter === 1)) && language === 'EN') {
           verses = BIBLE_CONTENT['EN-GEN-1'];
        } else {
           // Show "Content not available" message instead of confusing fallback
           verses = language === 'PT' ? [
             "Conteúdo não disponível nesta versão de demonstração.",
             "Estamos trabalhando para adicionar todos os livros e capítulos.",
             "Por favor, tente Gênesis 1, 2 ou 3 para ver o funcionamento das diferentes versões."
           ] : [
             "Content not available in this demo version.",
             "We are working to add all books and chapters.",
             "Please try Genesis 1, 2 or 3 to see how different versions work."
           ];
        }
      }
      
      setCurrentVerses(verses);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [canon, language, version, chapter, viewMode, selectedBook]);

  useEffect(() => {
    const handleSelection = () => {
      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
        // Don't clear immediately to allow clicking the popover
        return;
      }

      const range = selection.getRangeAt(0);
      const container = range.commonAncestorContainer;
      
      // Find the verse element
      let verseElement = container.nodeType === 1 ? (container as Element) : container.parentElement;
      while (verseElement && !verseElement.hasAttribute('data-verse-index')) {
        verseElement = verseElement.parentElement;
      }

      if (verseElement) {
        const index = parseInt(verseElement.getAttribute('data-verse-index') || '0');
        const rect = range.getBoundingClientRect();
        
        const preSelectionRange = range.cloneRange();
        preSelectionRange.selectNodeContents(verseElement);
        preSelectionRange.setEnd(range.startContainer, range.startOffset);
        const start = preSelectionRange.toString().length;
        const text = selection.toString();

        setCurrentSelection({
          verseIndex: index,
          start: start,
          end: start + text.length,
          text: text,
          rect: rect
        });
        setHighlightName(''); // Reset name on new selection
      }
    };

    document.addEventListener('mouseup', handleSelection);
    return () => document.removeEventListener('mouseup', handleSelection);
  }, []);

  const saveHighlight = () => {
    if (currentSelection) {
      const newHighlight: Highlight = {
        id: Date.now().toString(),
        verseIndex: currentSelection.verseIndex,
        start: currentSelection.start,
        end: currentSelection.end,
        text: currentSelection.text,
        colorId: selectedColor,
        name: highlightName || 'Favorito'
      };
      setHighlights([...highlights, newHighlight]);
      setCurrentSelection(null);
      window.getSelection()?.removeAllRanges();
    }
  };

  const cancelSelection = () => {
    setCurrentSelection(null);
    window.getSelection()?.removeAllRanges();
  };

  const renderVerseText = (index: number, text: string) => {
    const verseHighlights = highlights
      .filter(h => h.verseIndex === index)
      .sort((a, b) => a.start - b.start);

    if (verseHighlights.length === 0) return text;

    const segments = [];
    let lastIndex = 0;

    verseHighlights.forEach(h => {
      // Text before highlight
      if (h.start > lastIndex) {
        segments.push(<span key={`text-${lastIndex}`}>{text.slice(lastIndex, h.start)}</span>);
      }
      
      // Highlighted text
      const color = COLORS.find(c => c.id === h.colorId) || COLORS[0];
      segments.push(
        <span 
          key={h.id} 
          className={`${color.bg} px-0.5 rounded cursor-pointer relative group`}
        >
          {text.slice(h.start, h.end)}
          {/* Tooltip */}
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
            {h.name}
          </span>
        </span>
      );
      
      lastIndex = h.end;
    });

    // Remaining text
    if (lastIndex < text.length) {
      segments.push(<span key={`text-${lastIndex}`}>{text.slice(lastIndex)}</span>);
    }

    return segments;
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans" ref={containerRef}>
      {/* Top Utility Bar */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
            <span className="material-symbols-outlined text-primary text-3xl">menu_book</span>
            <h1 className="text-xl font-bold tracking-tight">Bíblia Sagrada</h1>
          </div>
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
              <button 
                onClick={() => setLanguage('PT')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${language === 'PT' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 dark:text-slate-400'}`}
              >
                PT
              </button>
              <button 
                onClick={() => setLanguage('EN')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${language === 'EN' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 dark:text-slate-400'}`}
              >
                EN
              </button>
            </div>
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`p-2 rounded-full transition-colors cursor-pointer ${isSearchOpen ? 'bg-primary/10 text-primary' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              <span className="material-symbols-outlined">search</span>
            </button>
          </div>
        </div>
        {/* Search Overlay */}
        {isSearchOpen && (
          <div className="absolute top-full left-0 right-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 shadow-lg animate-in slide-in-from-top-2 z-40">
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                <input
                  autoFocus
                  type="text"
                  placeholder={language === 'PT' ? "Buscar na Bíblia..." : "Search in Bible..."}
                  className="w-full pl-10 pr-10 py-3 bg-slate-100 dark:bg-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-primary text-slate-900 dark:text-slate-100"
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                />
                {searchTerm && (
                  <button 
                    onClick={() => { setSearchTerm(''); setSearchResults([]); }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <span className="material-symbols-outlined text-sm">close</span>
                  </button>
                )}
              </div>
              
              {/* Results */}
              {searchResults.length > 0 && (
                <div className="mt-4 max-h-60 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                  {searchResults.map((result, idx) => (
                    <div 
                      key={idx} 
                      className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all"
                      onClick={() => {
                        // Extract chapter from reference (e.g., "GEN 1:1")
                        const parts = result.reference.split(' ');
                        const bookId = parts[0];
                        const chap = parseInt(parts[1].split(':')[0]);
                        
                        // Find book object to set selectedBook (optional but good for breadcrumbs)
                        const book = BOOKS_DATA[canon][language].find(b => b.id === bookId);
                        if (book) setSelectedBook(book);
                        
                        setChapter(chap);
                        setSelectedChapter(chap);
                        setViewMode('reader');
                        setIsSearchOpen(false);
                      }}
                    >
                      <p className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">{result.reference}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 font-serif">{result.text}</p>
                    </div>
                  ))}
                </div>
              )}
              {searchTerm.length >= 3 && searchResults.length === 0 && (
                <div className="text-center py-8 text-slate-500">
                  <span className="material-symbols-outlined text-3xl mb-2 opacity-50">manage_search</span>
                  <p className="text-sm">{language === 'PT' ? 'Nenhum resultado encontrado.' : 'No results found.'}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Canon Selector & Version */}
        <div className="max-w-3xl mx-auto px-4 pb-4">
          <div className="flex flex-col gap-4">
            {/* Canon Selector */}
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl overflow-x-auto hide-scrollbar">
              <button 
                onClick={() => setCanon('PROTESTANT')}
                className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${canon === 'PROTESTANT' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
              >
                Protestante
              </button>
              <button 
                onClick={() => setCanon('CATHOLIC')}
                className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${canon === 'CATHOLIC' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
              >
                Católica
              </button>
              <button 
                onClick={() => setCanon('ETHIOPIAN')}
                className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${canon === 'ETHIOPIAN' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
              >
                Etíope
              </button>
              <button 
                onClick={() => setCanon('GNOSTIC')}
                className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${canon === 'GNOSTIC' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
              >
                Gnóstica
              </button>
              <button 
                onClick={() => setCanon('TORAH')}
                className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${canon === 'TORAH' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
              >
                Torá
              </button>
            </div>
            <div className="flex items-center justify-between gap-3">
              {/* Version Selector */}
              <div className="relative flex-1">
                <select 
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  className="w-full pl-4 pr-10 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl appearance-none focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm font-medium cursor-pointer"
                >
                  {BIBLE_DATA[canon][language].map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">expand_more</span>
              </div>
              {/* Text Settings */}
              <button 
                className="p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                onClick={() => alert('Configurações de texto (tamanho, fonte) em breve!')}
              >
                <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">format_size</span>
              </button>
              
              {/* Audio Button */}
              <button 
                className={`p-2.5 rounded-xl transition-colors cursor-pointer shadow-md ${isSpeaking ? 'bg-red-500 text-white hover:bg-red-600 shadow-red-500/20' : 'bg-primary text-white hover:bg-primary/90 shadow-primary/20'}`}
                onClick={handleSpeakChapter}
                title={isSpeaking ? "Parar Leitura" : "Ouvir Capítulo"}
              >
                <span className="material-symbols-outlined">{isSpeaking ? 'stop' : 'volume_up'}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Reader Area */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-8 relative z-10 pb-32">
        
        {/* Navigation Header (Breadcrumbs/Back) */}
        {viewMode !== 'books' && (
          <div className="mb-6 flex items-center gap-2">
            <button 
              onClick={handleBack}
              className="flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-lg">arrow_back</span>
              {language === 'PT' ? 'Voltar' : 'Back'}
            </button>
            <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-2"></div>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
              {selectedBook?.name} 
              {selectedChapter && ` > ${language === 'PT' ? 'Cap' : 'Ch'} ${selectedChapter}`}
            </span>
          </div>
        )}

        {/* View Mode: Books */}
        {viewMode === 'books' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8 text-center">
              <span className="text-primary font-bold tracking-widest text-xs uppercase">
                {canon === 'ETHIOPIAN' ? (language === 'PT' ? 'Cânon Etíope' : 'Ethiopian Canon') : 
                 canon === 'GNOSTIC' ? (language === 'PT' ? 'Textos Gnósticos' : 'Gnostic Texts') :
                 canon === 'NEW_TESTAMENT' ? (language === 'PT' ? 'Novo Testamento' : 'New Testament') :
                 canon === 'TORAH' ? (language === 'PT' ? 'Torá' : 'Torah') :
                 (language === 'PT' ? 'Antigo Testamento' : 'Old Testament')}
              </span>
              <h2 className="text-3xl font-extrabold mt-1">{language === 'PT' ? 'Livros' : 'Books'}</h2>
              <div className="h-1 w-12 bg-primary mx-auto mt-4 rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {BOOKS_DATA[canon][language].map((book) => (
                <button
                  key={book.id}
                  onClick={() => handleBookSelect(book)}
                  className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:border-primary hover:shadow-md transition-all text-left group"
                >
                  <h3 className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-primary transition-colors">{book.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{book.chapters} {language === 'PT' ? 'Capítulos' : 'Chapters'}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* View Mode: Chapters */}
        {viewMode === 'chapters' && selectedBook && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold">{selectedBook.name}</h2>
              <p className="text-slate-500 text-sm mt-1">{language === 'PT' ? 'Selecione o Capítulo' : 'Select Chapter'}</p>
            </div>
            <div className="grid grid-cols-5 md:grid-cols-8 gap-3">
              {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map((chap) => (
                <button
                  key={chap}
                  onClick={() => handleChapterSelect(chap)}
                  className="aspect-square flex items-center justify-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-primary hover:text-white hover:border-primary transition-all font-bold text-lg shadow-sm"
                >
                  {chap}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* View Mode: Verses */}
        {viewMode === 'verses' && selectedBook && selectedChapter && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold">{selectedBook.name} {selectedChapter}</h2>
              <p className="text-slate-500 text-sm mt-1">{language === 'PT' ? 'Selecione o Versículo' : 'Select Verse'}</p>
            </div>
            {/* Note: We don't have exact verse counts per chapter in mock data, so we'll estimate or use a fixed number like 30 for demo */}
            <div className="grid grid-cols-5 md:grid-cols-8 gap-3">
              {Array.from({ length: 30 }, (_, i) => i + 1).map((verse) => (
                <button
                  key={verse}
                  onClick={() => handleVerseSelect(verse)}
                  className="aspect-square flex items-center justify-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-primary hover:text-white hover:border-primary transition-all font-bold text-sm shadow-sm"
                >
                  {verse}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* View Mode: Reader */}
        {viewMode === 'reader' && (
          <div className="animate-in fade-in duration-500">
            <div className="mb-10 text-center">
              <span className="text-primary font-bold tracking-widest text-xs uppercase">
                {canon === 'ETHIOPIAN' ? (language === 'PT' ? 'Cânon Etíope' : 'Ethiopian Canon') : 
                 canon === 'GNOSTIC' ? (language === 'PT' ? 'Textos Gnósticos' : 'Gnostic Texts') :
                 canon === 'NEW_TESTAMENT' ? (language === 'PT' ? 'Novo Testamento' : 'New Testament') :
                 canon === 'TORAH' ? (language === 'PT' ? 'Torá' : 'Torah') :
                 (language === 'PT' ? 'Antigo Testamento' : 'Old Testament')}
              </span>
              <h2 className="text-3xl font-extrabold mt-1">{bookTitle}</h2>
              <div className="h-1 w-12 bg-primary mx-auto mt-4 rounded-full"></div>
            </div>
            
            {isLoading ? (
              <div className="space-y-6 animate-pulse">
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div>
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full"></div>
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6"></div>
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-4/5"></div>
              </div>
            ) : (
              <article className="space-y-8 text-lg md:text-xl leading-relaxed font-normal text-slate-800 dark:text-slate-200">
                {currentVerses.map((text, index) => (
                  <p key={index} data-verse-index={index} className="relative">
                    <sup className="text-primary font-bold mr-1 text-sm select-none">{index + 1}</sup>
                    {renderVerseText(index, text)}
                  </p>
                ))}
              </article>
            )}

            {/* Chapter Navigation */}
            <div className="flex justify-between items-center mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
              <button 
                onClick={() => {
                  if (chapter > 1) {
                    setChapter(chapter - 1);
                    setSelectedChapter(chapter - 1);
                  }
                }}
                disabled={chapter === 1}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-colors ${chapter === 1 ? 'text-slate-300 dark:text-slate-700 cursor-not-allowed' : 'text-primary hover:bg-primary/10'}`}
              >
                <span className="material-symbols-outlined">arrow_back</span>
                {language === 'PT' ? 'Capítulo Anterior' : 'Previous Chapter'}
              </button>
              <button 
                onClick={() => {
                  setChapter(chapter + 1);
                  setSelectedChapter(chapter + 1);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm text-primary hover:bg-primary/10 transition-colors"
              >
                {language === 'PT' ? 'Próximo Capítulo' : 'Next Chapter'}
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>

            {/* Signature Footer */}
            <footer className="mt-10 mb-32 text-center">
              <p className="text-slate-400 dark:text-slate-500 text-sm italic font-medium">
                "Japan cortes Religioso"
              </p>
            </footer>
          </div>
        )}
      </main>

      {/* Highlight Popover */}
      {currentSelection && (
        <div 
          className="fixed z-50 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 p-3 w-64 animate-in fade-in zoom-in-95 duration-200"
          style={{
            top: `${currentSelection.rect.bottom + window.scrollY + 10}px`,
            left: `${Math.min(Math.max(10, currentSelection.rect.left), window.innerWidth - 270)}px`
          }}
          onMouseDown={(e) => e.stopPropagation()} // Prevent closing when clicking inside
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">Novo Favorito</span>
              <button onClick={cancelSelection} className="text-slate-400 hover:text-slate-600">
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
            
            {/* Color Selection */}
            <div className="flex gap-2 justify-center">
              {COLORS.map(color => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color.id)}
                  className={`size-8 rounded-full ${color.bg} border-2 ${selectedColor === color.id ? color.border : 'border-transparent'} transition-all hover:scale-110`}
                />
              ))}
            </div>

            {/* Name Input */}
            <input
              type="text"
              value={highlightName}
              onChange={(e) => setHighlightName(e.target.value)}
              placeholder="Nome do favorito (opcional)"
              className="w-full text-sm px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary outline-none"
              autoFocus
            />

            <button 
              onClick={saveHighlight}
              className="w-full bg-primary text-white text-sm font-bold py-2 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Salvar Favorito
            </button>
          </div>
          {/* Arrow */}
          <div className="absolute -top-2 left-4 size-4 bg-white dark:bg-slate-800 border-t border-l border-slate-200 dark:border-slate-700 rotate-45"></div>
        </div>
      )}

      {/* Navigation Breadcrumbs / FAB */}
      <div className="fixed bottom-24 right-6 flex flex-col gap-3 z-40">
        <button className="w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform cursor-pointer relative">
          <span className="material-symbols-outlined">bookmarks</span>
          {highlights.length > 0 && (
            <span className="absolute -top-1 -right-1 size-5 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900">
              {highlights.length}
            </span>
          )}
        </button>
      </div>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 py-3 flex justify-between items-center z-20">
        <button onClick={() => onNavigate('home')} className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-bold tracking-wide">Home</span>
        </button>
        <button onClick={() => onNavigate('reader')} className="flex flex-col items-center gap-1 text-primary cursor-pointer">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>menu_book</span>
          <span className="text-[10px] font-bold tracking-wide">Bíblia</span>
        </button>
        <button onClick={() => onNavigate('study')} className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">search</span>
          <span className="text-[10px] font-bold tracking-wide">Busca</span>
        </button>
        <button onClick={() => onNavigate('archaeology')} className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">map</span>
          <span className="text-[10px] font-bold tracking-wide">Mapas</span>
        </button>
        <button onClick={() => onNavigate('profile')} className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold tracking-wide">Perfil</span>
        </button>
      </nav>

      {/* Secondary Overlay Image (Abstract) */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-0">
        <img className="w-full h-full object-cover" alt="Abstract parchment texture for reading background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfmmyS_otv5HcPDmppSjKqe6tTolmt68gI70Nqq3pjeB3DWhHBAZnGhssMGXxMQ3BOlsPGxsOWVgyFyu6ReDyDaFVVILZluVPzEnEBjSYMglOlioJUENKKrtwkzbgMR6LlghzdURRxP11AW_F21vkzsG9PJ1usvImJHvrhuSTHX9_RUCmZiF-rnxN13YNwYwHJrb9PQDs8BiwwgRq3suQav76fCgBIoYkXdYvYQOkClqdQE5EdR9Pw5Amp20MVfLY4hbVSk6UFH0HS"/>
      </div>
    </div>
  );
}
