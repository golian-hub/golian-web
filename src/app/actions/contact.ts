'use server';

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactMessage(data: {
  nombre: string;
  email: string;
  mensaje: string;
}) {
  try {
    await resend.emails.send({
      from: 'Golian Web <onboarding@resend.dev>',
      to: 'goliancompany@gmail.com',
      subject: `Nuevo mensaje de contacto de ${data.nombre}`,
      replyTo: data.email,
      html: `
        <h2>Nuevo mensaje de contacto</h2>
        <p><strong>Nombre:</strong> ${data.nombre}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${data.mensaje}</p>
      `,
    });

    return { success: true };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error };
  }
}
