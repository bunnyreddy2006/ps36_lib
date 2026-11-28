export const INITIAL_BOOKS = [
  {
    id: "b1",
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    category: "Computer Science",
    description: "An invaluable guide to the principles and trade-offs of modern data architecture, storage, processing, and scalable distributed systems.",
    cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
    available: true,
    totalCopies: 5,
    availableCopies: 3,
    isbn: "978-1449373320",
    publishedYear: 2017,
    rating: 4.9
  },
  {
    id: "b2",
    title: "Artificial Intelligence: A Modern Approach",
    author: "Stuart Russell & Peter Norvig",
    category: "Artificial Intelligence",
    description: "The authoritative comprehensive introduction to modern AI covering machine learning, search algorithms, robotics, and probabilistic reasoning.",
    cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    available: true,
    totalCopies: 4,
    availableCopies: 2,
    isbn: "978-0134610993",
    publishedYear: 2020,
    rating: 4.8
  },
  {
    id: "b3",
    title: "Hands-On Machine Learning with Scikit-Learn",
    author: "Aurélien Géron",
    category: "Data Science",
    description: "Practical guide to building intelligent systems using Python, Scikit-Learn, Keras, and TensorFlow through hands-on concrete examples.",
    cover: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
    available: true,
    totalCopies: 6,
    availableCopies: 4,
    isbn: "978-1492032649",
    publishedYear: 2019,
    rating: 4.9
  },
  {
    id: "b4",
    title: "Clean Code: A Handbook of Agile Software Craftsmanship",
    author: "Robert C. Martin",
    category: "Computer Science",
    description: "Even bad code can function. But if code isn't clean, it can bring a development organization to its knees. Learn best practices for clean code.",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80",
    available: false,
    totalCopies: 3,
    availableCopies: 0,
    isbn: "978-0132350884",
    publishedYear: 2008,
    rating: 4.7
  },
  {
    id: "b5",
    title: "Deep Learning",
    author: "Ian Goodfellow, Yoshua Bengio & Aaron Courville",
    category: "Artificial Intelligence",
    description: "The definitive textbook on deep neural networks, mathematical background, backpropagation, convolutional networks, and generative modeling.",
    cover: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=600&q=80",
    available: true,
    totalCopies: 4,
    availableCopies: 1,
    isbn: "978-0262035613",
    publishedYear: 2016,
    rating: 4.8
  },
  {
    id: "b6",
    title: "The Pragmatic Programmer",
    author: "David Thomas & Andrew Hunt",
    category: "Engineering",
    description: "Illustrates software development best practices, career development, architecture philosophy, and effective team problem-solving skills.",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    available: true,
    totalCopies: 5,
    availableCopies: 5,
    isbn: "978-0135957059",
    publishedYear: 2019,
    rating: 4.9
  },
  {
    id: "b7",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    category: "Literature",
    description: "A Pulitzer Prize-winning classic masterpiece examining prejudice, empathy, and justice through the eyes of young Scout Finch in Maycomb, Alabama.",
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80",
    available: true,
    totalCopies: 8,
    availableCopies: 6,
    isbn: "978-0060935467",
    publishedYear: 1960,
    rating: 4.9
  },
  {
    id: "b8",
    title: "Python for Data Analysis",
    author: "Wes McKinney",
    category: "Data Science",
    description: "Complete guide for manipulating, processing, cleaning, and crunching datasets in Python using Pandas, NumPy, and IPython.",
    cover: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    available: true,
    totalCopies: 4,
    availableCopies: 2,
    isbn: "978-1491957660",
    publishedYear: 2017,
    rating: 4.6
  },
  {
    id: "b9",
    title: "Research Methodology: Methods and Techniques",
    author: "C.R. Kothari",
    category: "Research",
    description: "Fundamental textbook detailing scientific research methodologies, data collection protocols, hypothesis testing, and academic thesis preparation.",
    cover: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80",
    available: true,
    totalCopies: 3,
    availableCopies: 3,
    isbn: "978-8122424881",
    publishedYear: 2004,
    rating: 4.5
  },
  {
    id: "b10",
    title: "Site Reliability Engineering",
    author: "Niall Murphy, Betsy Beyer et al.",
    category: "Engineering",
    description: "How Google runs production systems. Insightful essays and explanations on monitoring, incident response, deployment automation, and service reliability.",
    cover: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
    available: true,
    totalCopies: 5,
    availableCopies: 4,
    isbn: "978-1491929124",
    publishedYear: 2016,
    rating: 4.8
  },
  {
    id: "b11",
    title: "1984: A Dystopian Masterpiece",
    author: "George Orwell",
    category: "Literature",
    description: "A profound literary critique of totalitarian surveillance, propaganda, and thought suppression in a chilling futuristic society.",
    cover: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80",
    available: true,
    totalCopies: 6,
    availableCopies: 5,
    isbn: "978-0451524935",
    publishedYear: 1949,
    rating: 4.9
  },
  {
    id: "b12",
    title: "Reinforcement Learning: An Introduction",
    author: "Richard S. Sutton & Andrew G. Barto",
    category: "Artificial Intelligence",
    description: "Comprehensive foundational text on Markov decision processes, Q-learning, policy gradients, and modern deep reinforcement learning techniques.",
    cover: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80",
    available: false,
    totalCopies: 2,
    availableCopies: 0,
    isbn: "978-0262039246",
    publishedYear: 2018,
    rating: 4.7
  }
];

export const INITIAL_BORROWS = [
  {
    id: "br-101",
    userId: "u1",
    userName: "Alex Mercer",
    bookId: "b1",
    bookTitle: "Designing Data-Intensive Applications",
    bookCover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
    author: "Martin Kleppmann",
    borrowDate: "2026-08-20",
    dueDate: "2026-09-10",
    returnDate: null,
    status: "BORROWED" // BORROWED, RETURNED, OVERDUE
  },
  {
    id: "br-102",
    userId: "u1",
    userName: "Alex Mercer",
    bookId: "b4",
    bookTitle: "Clean Code: A Handbook of Agile Software Craftsmanship",
    bookCover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80",
    author: "Robert C. Martin",
    borrowDate: "2026-08-01",
    dueDate: "2026-08-22",
    returnDate: null,
    status: "OVERDUE"
  },
  {
    id: "br-103",
    userId: "u1",
    userName: "Alex Mercer",
    bookId: "b6",
    bookTitle: "The Pragmatic Programmer",
    bookCover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    author: "David Thomas & Andrew Hunt",
    borrowDate: "2026-07-10",
    dueDate: "2026-07-31",
    returnDate: "2026-07-28",
    status: "RETURNED"
  },
  {
    id: "br-104",
    userId: "u2",
    userName: "Sophia Chen",
    bookId: "b2",
    bookTitle: "Artificial Intelligence: A Modern Approach",
    bookCover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    author: "Stuart Russell & Peter Norvig",
    borrowDate: "2026-08-15",
    dueDate: "2026-09-05",
    returnDate: null,
    status: "BORROWED"
  }
];

export const INITIAL_FINES = [
  {
    id: "fn-501",
    borrowId: "br-102",
    userId: "u1",
    userName: "Alex Mercer",
    bookTitle: "Clean Code: A Handbook of Agile Software Craftsmanship",
    dueDate: "2026-08-22",
    returnDate: "Not Returned",
    lateDays: 12,
    amount: 12.00,
    status: "UNPAID" // UNPAID, PAID
  },
  {
    id: "fn-502",
    borrowId: "br-098",
    userId: "u1",
    userName: "Alex Mercer",
    bookTitle: "Deep Learning",
    dueDate: "2026-06-15",
    returnDate: "2026-06-20",
    lateDays: 5,
    amount: 5.00,
    status: "PAID"
  }
];

export const INITIAL_USERS = [
  {
    id: "u1",
    name: "Alex Mercer",
    email: "alex.mercer@booksphere.org",
    username: "alexm",
    role: "USER",
    membershipDate: "2024-03-15",
    activeBorrows: 2,
    totalFines: 12.00,
    status: "ACTIVE"
  },
  {
    id: "u2",
    name: "Sophia Chen",
    email: "sophia.chen@booksphere.org",
    username: "sophiac",
    role: "USER",
    membershipDate: "2024-06-01",
    activeBorrows: 1,
    totalFines: 0.00,
    status: "ACTIVE"
  },
  {
    id: "u3",
    name: "Neeraj",
    email: "vasaneerajkumarreddy@gmail.com",
    username: "admin",
    role: "ADMIN",
    membershipDate: "2023-01-10",
    activeBorrows: 0,
    totalFines: 0.00,
    status: "ACTIVE"
  }
];
