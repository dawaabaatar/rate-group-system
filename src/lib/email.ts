// Зөвхөн edu.mn болон түүний дэд домэйн (жишээ: school.edu.mn). Header injection-оос
// сэргийлж mailbox хэсэгт зөвхөн энгийн тэмдэгт зөвшөөрнө.
const EDU_MN = /^[a-z0-9._%+-]{1,64}@([a-z0-9-]+\.)*edu\.mn$/

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase()
}

export function isEduMnEmail(email: string): boolean {
  return email.length <= 254 && EDU_MN.test(email)
}

// Яг таарсан хаягууд (домэйн биш), таслалаар тусгаарласан. Жишээ нь админы хувийн имэйл.
const SIMPLE_EMAIL = /^[a-z0-9._%+-]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)+$/

function extraAllowedEmails(): Set<string> {
  return new Set(
    (process.env.EXTRA_ALLOWED_EMAILS ?? '')
      .split(',')
      .map(normalizeEmail)
      .filter((e) => e.length <= 254 && SIMPLE_EMAIL.test(e)),
  )
}

/** edu.mn эсвэл EXTRA_ALLOWED_EMAILS-д яг заасан хаяг. */
export function isAllowedEmail(email: string): boolean {
  return isEduMnEmail(email) || extraAllowedEmails().has(email)
}
