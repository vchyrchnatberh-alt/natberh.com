import type { NextApiRequest, NextApiResponse } from "next";

const mail = require("@sendgrid/mail");

mail.setApiKey(process.env.SENDGRID_API_KEY);

export default async function contact(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const body = JSON.parse(req.body);
  const message = `
  <div style="max-width: 500px; margin: 0 auto;">
  <img border="0" style="display:block; object-fit:cover; margin:0 auto 20px;" width="140" alt="natberh" data-proportionally-constrained="true" data-responsive="false" src="http://cdn.mcauto-images-production.sendgrid.net/bc988ad24e750c6d/8df7222b-0f2b-49d9-bae6-159b2e511fec/180x180.png" height="140">
  <div style="font-family: inherit; text-align: center"><span style="font-size: 24px; ">New message from ${body.name}</span></div>
  <br>
  <div style="font-family: inherit; text-align: left"; margin-bottom: 5px;><span style="font-size: 18px">Name: ${body.name}</span></div>
  <div style="font-family: inherit; text-align: left"; margin-bottom: 5px;><span style="font-size: 18px">Email: ${body.email}</span></div>
  <br>
  <div style="font-family: inherit; text-align: left"; margin-bottom: 5px;><span style="font-size: 18px">Phone Number: ${body.phoneNumber}</span></div>
  <div style="font-family: inherit; text-align: left"><span style="font-size: 18px; margin-bottom: 5px;"><strong>Budget: ${body.budget}</strong></span></div>
  <br>
  <div style="font-family: inherit; text-align: left"><span style="font-size: 18px"; margin-bottom: 5px;>Description: ${body.description}</span></div>
  <div style="font-family: inherit; text-align: left"><span style="font-size: 18px">Project: ${body.aboutProject}</span></div>

  </div>
  `;

  const data = {
    to: "free3et@gmail.com",
    from: "natberhdev@outlook.com",
    subject: `New message from ${body.name}`,
    text: message,
    html: message.replace(/\r\n/g, "<br />"),
  };

  try {
    const result = await mail.send(data);
    res.status(200).send({ result });
  } catch (error) {
    res.status(500).json({ error: "Bad connection" });
  }
}
