// Apply only to the English speech transcript. Keep corrections narrow
// and leave ordinary words, typed input and place numbers untouched.
export function guideTerms(raw){
  return raw.trim()
    .replace(/\bshin[ -]?j[ou]k[ou]\s+(?:gy[ou][ -]?[ae]n|goyen|goen)\b/gi,'Shinjuku Gyoen')
    .replace(/\bshin[ -]?j[ou]k[ou]\s+gate\b/gi,'Shinjuku Gate')
    .replace(/\bt[ao]mamo\s+pond\b/gi,'Tamamo Pond')
    .replace(/\bok[iy][td]o\s+(gate(?:house)?)\b/gi,(_,noun)=>'Okido '+noun)
    .replace(/\br[ao]ku{1,2}[ -]?(?:tei?|tay|t)[ -]?(?:tea|t)\s*house\b/gi,'Rakuu-tei Tea House')
    .replace(/\bpenn[ -](?=(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|[1-9]|1[0-9]|20)\b)/gi,'pin ')
    .replace(/^(tell me about|show me|go to|what is) (pintu|pintan|pintwell)(?=[?.!]*$)/i,
      (_,lead,word)=>lead+' pin '+({pintu:2,pintan:10,pintwell:12})[word.toLowerCase()])
}
