import type { NextApiRequest, NextApiResponse } from "next";
import path from "path";
const fs = require("fs");
const mail = require("@sendgrid/mail");

const { SENDGRID_API_KEY, MY_EMAIL, COMPANY_EMAIL } = process.env;
mail.setApiKey(SENDGRID_API_KEY);

export default async function vacancyApply(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const body = JSON.parse(req.body);
  const { name, contact, residence, position, files } = body;

  const message = `
  Name: ${name}\r\n
  ToContact: ${contact}\r\n
  Residence: ${residence}\r\n
  Position: ${position}\r\n
  `;

  const attachmentFiles = files.map((file) => ({
    content: fs.readFileSync(
      path.join(process.cwd(), "/public/files", file.fileName),
      { encoding: "base64" }
    ),
    filename: file.filename,
    type: file.filetype,
    disposition: "attachment",
    content_id: file.uid,
  }));

  const data = {
    to: COMPANY_EMAIL,
    from: MY_EMAIL,
    subject: `New message from ${name}`,
    text: message,
    html: message.replace(/\r\n/g, "<br />"),
    attachments: attachmentFiles,
  };

  try {
    const result = await mail.send(data);
    res.status(200).send({ result });
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ error: "Bad connection" });
  }
}
