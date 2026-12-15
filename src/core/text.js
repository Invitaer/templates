export const firstNameOf = (fullName) => (fullName ? fullName.trim().split(/\s+/)[0] : '');

// Content comes from an editable payload: never assume an array is present.
export const asArray = (value) => (Array.isArray(value) ? value : []);

export const ticketsLabel = (tickets) =>
  `${tickets} ${Number(tickets) === 1 ? 'boleto' : 'boletos'}`;
