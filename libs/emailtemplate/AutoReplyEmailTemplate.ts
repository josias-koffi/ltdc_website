import {
  EmailSubjectEnum,
  FormInterface,
} from "@/libs/interfaces/Interfaces";

const escapeHtml = (value: unknown): string =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

interface AutoReplyContent {
  title: string;
  label: string;
  intro: string;
  next: string;
}

const getContent = (subject: EmailSubjectEnum): AutoReplyContent => {
  switch (subject) {
    case EmailSubjectEnum.Demande_de_pour_la_maraude:
      return {
        title: "Merci pour votre envie de rejoindre nos maraudes",
        label: "Votre demande de bénévolat pour la maraude",
        intro:
          "Nous avons bien reçu votre demande de bénévolat pour la maraude. Votre engagement auprès des personnes en difficulté compte énormément pour nous.",
        next: "Un membre de l'équipe vous contactera prochainement pour échanger avec vous sur vos disponibilités et les prochaines sorties.",
      };
    case EmailSubjectEnum.Demande_de_volontariat:
      return {
        title: "Merci pour votre candidature de bénévole",
        label: "Votre candidature de bénévole",
        intro:
          "Nous avons bien reçu votre demande de volontariat. Merci de vouloir donner de votre temps à l'association.",
        next: "Un membre de l'équipe étudiera votre candidature et reviendra vers vous rapidement.",
      };
    case EmailSubjectEnum.Demande_de_partenariat:
      return {
        title: "Merci pour votre proposition de partenariat",
        label: "Votre proposition de partenariat",
        intro:
          "Nous avons bien reçu votre demande de partenariat. Nous vous remercions de l'intérêt que vous portez à notre association.",
        next: "Notre équipe étudiera votre proposition et vous répondra dans les meilleurs délais.",
      };
    default:
      return {
        title: "Nous avons bien reçu votre message",
        label: "Votre prise de contact",
        intro:
          "Merci d'avoir pris contact avec l'association Les travailleurs du cœur (LTDC). Votre message nous est bien parvenu.",
        next: "Nous vous répondrons dans les meilleurs délais.",
      };
  }
};

/**
 * Builds the HTML of the automatic acknowledgement sent to the person who
 * submitted a form. All user-provided values are HTML-escaped.
 */
export function generateAutoReplyHtml(
  form: FormInterface,
  subject: EmailSubjectEnum,
): string {
  const { title, label, intro, next } = getContent(subject);
  const firstName = "firstName" in form ? form.firstName : "";
  const displayName = escapeHtml(firstName || form.name);

  return `
<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
  </head>
  <body style="font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f9f9f9; color: #333;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9f9f9;">
      <tr>
        <td align="center" style="padding: 20px 10px;">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; width: 100%; background: #fff; border: 1px solid #ddd; border-radius: 8px;">
            <tr>
              <td style="background-color: #6d35ac; color: #fff; text-align: center; padding: 24px; border-radius: 8px 8px 0 0;">
                <h1 style="margin: 0; font-size: 22px;">${escapeHtml(title)}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding: 24px; font-size: 15px; line-height: 1.6;">
                <p style="margin-top: 0;">Bonjour ${displayName},</p>
                <p>${escapeHtml(intro)}</p>
                <p>${escapeHtml(next)}</p>
                <p style="border-left: 4px solid #ff7f00; padding-left: 12px; color: #555;">
                  Objet : <strong>${escapeHtml(label)}</strong>
                </p>
                <p>Ceci est un message automatique, merci de ne pas y répondre directement.</p>
                <p style="margin-bottom: 0;">À très bientôt,<br /><strong>L'équipe de l'association LTDC</strong></p>
              </td>
            </tr>
            <tr>
              <td style="text-align: center; padding: 16px; font-size: 12px; color: #888; border-top: 1px solid #eee;">
                Les travailleurs du cœur — Association LTDC
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;
}
