import { subDays, format } from "date-fns";

const categories = {
  income: ["Salary", "Freelance", "Investment", "Bonus", "Refund"],
  expense: [
    "Housing",
    "Food & Dining",
    "Transportation",
    "Entertainment",
    "Healthcare",
    "Shopping",
    "Utilities",
    "Education",
  ],
};

const generateId = () => Math.random().toString(36).substr(2, 9);

export const generateTransactions = () => {
  const txns = [];
  const today = new Date();

  // Generate 6 months of data
  for (let i = 180; i >= 0; i--) {
    const date = subDays(today, i);
    const dayOfWeek = date.getDay();

    // Salary on 1st and 15th
    if (date.getDate() === 1 || date.getDate() === 15) {
      txns.push({
        id: generateId(),
        date: format(date, "yyyy-MM-dd"),
        description: "Monthly Salary",
        amount: 3800 + Math.random() * 400,
        category: "Salary",
        type: "income",
      });
    }

    // Random expenses 3-5 times per week
    if (dayOfWeek !== 0 && Math.random() > 0.3) {
      const expCats = categories.expense;
      const cat = expCats[Math.floor(Math.random() * expCats.length)];
      const amounts = {
        Housing: [800, 1500],
        "Food & Dining": [12, 85],
        Transportation: [8, 60],
        Entertainment: [15, 120],
        Healthcare: [20, 200],
        Shopping: [25, 300],
        Utilities: [40, 180],
        Education: [30, 150],
      };
      const [min, max] = amounts[cat];
      txns.push({
        id: generateId(),
        date: format(date, "yyyy-MM-dd"),
        description: `${cat} payment`,
        amount: min + Math.random() * (max - min),
        category: cat,
        type: "expense",
      });
    }

    // Occasional extra income
    if (Math.random() > 0.93) {
      const cat =
        categories.income[
          Math.floor(Math.random() * (categories.income.length - 1)) + 1
        ];
      txns.push({
        id: generateId(),
        date: format(date, "yyyy-MM-dd"),
        description: `${cat} payment`,
        amount: 100 + Math.random() * 900,
        category: cat,
        type: "income",
      });
    }
  }

  return txns.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const INITIAL_TRANSACTIONS = generateTransactions();

export const CATEGORIES = categories;
