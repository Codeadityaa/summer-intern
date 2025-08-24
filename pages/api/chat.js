import fetch from 'node-fetch';
export default async function handler(req,res){
  if(req.method !== 'POST') return res.status(405).end();
  const { message } = req.body;
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  if(geminiKey){
    try{
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta1/models/text-bison-001:generateText?key=' + geminiKey, {
        method:'POST', headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ prompt: message })
      });
      const data = await r.json();
      return res.json({ output: data });
    }catch(e){
      return res.json({ message:'Gemini call failed', error: String(e) });
    }
  } else if(openaiKey){
    try{
      const r = await fetch('https://api.openai.com/v1/chat/completions', {
        method:'POST', headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer ' + openaiKey },
        body: JSON.stringify({ model:'gpt-4o-mini', messages:[{ role:'user', content: message }] })
      });
      const data = await r.json();
      return res.json({ output: data.choices?.[0]?.message?.content || data });
    }catch(e){
      return res.json({ message:'OpenAI call failed', error: String(e) });
    }
  } else {
    return res.json({ output: "Demo AI reply: " + message });
  }
}
