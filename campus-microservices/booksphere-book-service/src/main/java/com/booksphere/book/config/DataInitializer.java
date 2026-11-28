package com.booksphere.book.config;

import com.booksphere.book.entity.Book;
import com.booksphere.book.repository.BookRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final BookRepository bookRepository;

    public DataInitializer(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    @Override
    public void run(String... args) {
        if (bookRepository.count() == 0) {
            Book b1 = createBook(
                    "Designing Data-Intensive Applications",
                    "Martin Kleppmann",
                    "Computer Science",
                    "An invaluable guide to the principles and trade-offs of modern data architecture, storage, processing, and scalable distributed systems.",
                    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
                    5, 3, "978-1449373320", 2017, 4.9
            );

            Book b2 = createBook(
                    "Artificial Intelligence: A Modern Approach",
                    "Stuart Russell & Peter Norvig",
                    "Artificial Intelligence",
                    "The authoritative comprehensive introduction to modern AI covering machine learning, search algorithms, robotics, and probabilistic reasoning.",
                    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
                    4, 2, "978-0134610993", 2020, 4.8
            );

            Book b3 = createBook(
                    "Hands-On Machine Learning with Scikit-Learn",
                    "Aurélien Géron",
                    "Data Science",
                    "Practical guide to building intelligent systems using Python, Scikit-Learn, Keras, and TensorFlow through hands-on concrete examples.",
                    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
                    6, 4, "978-1492032649", 2019, 4.9
            );

            Book b4 = createBook(
                    "Clean Code: A Handbook of Agile Software Craftsmanship",
                    "Robert C. Martin",
                    "Computer Science",
                    "Even bad code can function. But if code isn't clean, it can bring a development organization to its knees. Learn best practices for clean code.",
                    "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80",
                    3, 0, "978-0132350884", 2008, 4.7
            );

            Book b5 = createBook(
                    "Deep Learning",
                    "Ian Goodfellow, Yoshua Bengio & Aaron Courville",
                    "Artificial Intelligence",
                    "A textbook on deep learning covering linear algebra, probability, deep feedforward networks, convolutional networks, and generative modeling.",
                    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
                    4, 3, "978-0262035613", 2016, 4.9
            );

            Book b6 = createBook(
                    "Introduction to Algorithms (CLRS)",
                    "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest & Clifford Stein",
                    "Computer Science",
                    "The leading global algorithms reference covering rigorous mathematical proofs, dynamic programming, graph algorithms, and data structures.",
                    "https://images.unsplash.com/photo-1507842229452-7b172a1cd0df?auto=format&fit=crop&w=600&q=80",
                    5, 4, "978-0262046305", 2022, 4.9
            );

            Book b7 = createBook(
                    "The Pragmatic Programmer",
                    "David Thomas & Andrew Hunt",
                    "Software Engineering",
                    "Classic philosophies, career advice, architectural insights, and practical craftsmanship for modern software developers.",
                    "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
                    4, 2, "978-0135957059", 2019, 4.8
            );

            Book b8 = createBook(
                    "Database System Concepts",
                    "Abraham Silberschatz, Henry F. Korth & S. Sudarshan",
                    "Database Systems",
                    "Foundational database engineering textbook detailing relational models, SQL standards, normalization, storage indexing, and transaction recovery.",
                    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80",
                    3, 1, "978-0078022159", 2019, 4.6
            );

            bookRepository.saveAll(List.of(b1, b2, b3, b4, b5, b6, b7, b8));
            System.out.println("✅ DataInitializer: Successfully seeded " + bookRepository.count() + " books into PostgreSQL database.");
        }
    }

    private Book createBook(String title, String author, String category, String description,
                            String cover, int totalCopies, int availableCopies, String isbn,
                            int publishedYear, double rating) {
        Book book = new Book();
        book.setTitle(title);
        book.setAuthor(author);
        book.setCategory(category);
        book.setDescription(description);
        book.setCover(cover);
        book.setTotalCopies(totalCopies);
        book.setAvailableCopies(availableCopies);
        book.setAvailable(availableCopies > 0);
        book.setIsbn(isbn);
        book.setPublishedYear(publishedYear);
        book.setRating(rating);
        return book;
    }
}
