import { budgets, needs } from './content';

export const limits = { name: 120, company: 160, email: 254, phone: 32, msg: 2000 };
export type Channel = 'email' | 'whatsapp';

const emailPattern = /^[^\s@<>,;]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;

export function readEnquiry(data: FormData) {
  const read = (key: string) => {
    const value = data.get(key);
    return typeof value === 'string' ? value.trim() : '';
  };
  return {
    name: read('name'), company: read('company'), email: read('email'), phone: read('phone'),
    type: read('type'), budget: read('budget'), msg: read('msg'),
  };
}

type Enquiry = ReturnType<typeof readEnquiry>;
export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

export function validateEnquiry(draft: Enquiry, channel: Channel): FieldErrors {
  const errors: FieldErrors = {};
  const { name, company, email, phone, type, budget, msg } = draft;
  if (!name) errors.name = 'Enter your name.';
  else if (name.length > limits.name || /[\r\n]/.test(name)) errors.name = 'Enter your name on one line.';
  if (company.length > limits.company || /[\r\n]/.test(company)) errors.company = 'Enter a shorter company name.';
  if (channel === 'email') {
    if (email.length > limits.email || !emailPattern.test(email) || email.startsWith('.') || email.includes('.@') || email.includes('..')) {
      errors.email = 'Enter a valid email address.';
    }
    if (phone && (phone.length > limits.phone || !/^\+?[\d ().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))) {
      errors.phone = 'Enter 7 to 15 digits or leave this blank.';
    }
  }
  if (type && !needs.includes(type)) errors.type = 'Choose a project type from the list.';
  if (budget && !budgets.includes(budget)) errors.budget = 'Choose a budget from the list.';
  if (channel === 'email' && msg.length < 10) errors.msg = 'Tell us a little more (at least 10 characters).';
  if (channel === 'whatsapp' && !type && !msg) errors.msg = 'Pick what you need or add a line about it.';
  if (msg.length > limits.msg) errors.msg = `Use at most ${limits.msg} characters.`;
  return errors;
}

export function whatsappMessage({ name, company, type, budget, msg }: Enquiry) {
  const lines = [`Hi CodeNeuron, I'm ${name}${company ? ` from ${company}` : ''}.`];
  if (type) lines.push(`I'm looking to build: ${type}`);
  if (budget) lines.push(`Budget: ${budget}`);
  if (msg) lines.push('', msg);
  return lines.join('\n');
}
