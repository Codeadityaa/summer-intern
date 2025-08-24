import formidable from 'formidable';
import { recommendJobsFromText } from '../../../server/mockAi';
export const config = { api: { bodyParser: false } };
export default async function handler(req,res){
  if(req.method !== 'POST') return res.status(405).end();
  const form = new formidable.IncomingForm();
  form.parse(req, async (err, fields, files) => {
    if(err) return res.status(500).json({ message: 'Upload error', error: String(err) });
    const file = files.resume;
    const text = (file && file.originalFilename) ? file.originalFilename : fields.text || 'no-text';
    const recommendations = await recommendJobsFromText(text);
    return res.json({ url: '/uploads/' + (file && file.originalFilename), recommendations });
  });
}
