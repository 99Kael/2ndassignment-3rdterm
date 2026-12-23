
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Grid,
  CircularProgress,
  Alert,
  TextField,
} from "@mui/material";

function Products() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    isbn: "",
    judul: "",
    penulis: "",
    penerbit: "",
    tahun_terbit: "",
    stok: "",
  });

  const fetchBooks = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:3000/api/buku", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch books");
      }

      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:3000/api/buku", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          tahun_terbit: Number(form.tahun_terbit),
          stok: Number(form.stok),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add book");
      }

      setSuccess("Book added successfully!");

      setForm({
        isbn: "",
        judul: "",
        penulis: "",
        penerbit: "",
        tahun_terbit: "",
        stok: "",
      });

      await fetchBooks();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Box sx={{ px: 3, py: 5, maxWidth: 1200, mx: "auto" }}>
      <Typography variant="h4" sx={{ mb: 4, textAlign: "center" }}>
        Our Books
      </Typography>

      {/* Add Book Form */}
      <Card sx={{ mb: 5, p: 2 }}>
        <CardContent>
          <Typography variant="h5" sx={{ mb: 3 }}>
            Add New Book
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              {[
                ["isbn", "ISBN"],
                ["judul", "Book Title"],
                ["penulis", "Author"],
                ["penerbit", "Publisher"],
                ["tahun_terbit", "Publication Year"],
                ["stok", "Stock"],
              ].map(([name, label]) => (
                <Grid item xs={12} sm={6} key={name}>
                  <TextField
                    fullWidth
                    required
                    name={name}
                    label={label}
                    value={form[name]}
                    onChange={handleChange}
                    type={
                      name === "tahun_terbit" || name === "stok"
                        ? "number"
                        : "text"
                    }
                  />
                </Grid>
              ))}
            </Grid>

            <Button
              type="submit"
              variant="contained"
              sx={{ mt: 3 }}
            >
              Add Book
            </Button>
          </Box>
        </CardContent>
      </Card>

      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {/* Book List */}
      {loading && (
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Loading books...</Typography>
        </Box>
      )}

      {!loading && !error && books.length === 0 && (
        <Alert severity="info">No books available.</Alert>
      )}

      {!loading && (
        <Grid container spacing={3}>
          {books.map((book) => (
            <Grid item xs={12} sm={6} md={4} key={book.id}>
              <Card sx={{
                height: "100%",
                borderRadius: 2,
                boxShadow: 3,
                transition: "0.2s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: 6,
                },
              }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    {book.judul}
                  </Typography>
                  <Typography color="text.secondary">
                    Author: {book.penulis}
                  </Typography>
                  <Typography color="text.secondary">
                    Publisher: {book.penerbit}
                  </Typography>
                  <Typography color="text.secondary">
                    Year: {book.tahun_terbit}
                  </Typography>
                  <Typography color="text.secondary" sx={{ mb: 3 }}>
                    Stock: {book.stok}
                  </Typography>

                  <Button
                    component={Link}
                    to={`/products/${book.id}`}
                    variant="contained"
                    fullWidth
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}

export default Products;
