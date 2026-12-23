
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
} from "@mui/material";

function ProductDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `http://localhost:3000/api/buku/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch book");
        }

        setBook(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ textAlign: "center", mt: 5 }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Loading book details...</Typography>
      </Box>
    );
  }

  if (error || !book) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Alert severity="error">
          {error || "Book not found"}
        </Alert>
        <Button component={Link} to="/products" variant="contained" sx={{ mt: 2 }}>
          Back to Books
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", px: 3, py: 5 }}>
      <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom>
            {book.judul}
          </Typography>

          <Typography variant="body1" sx={{ mb: 1 }}>
            ISBN: {book.isbn}
          </Typography>

          <Typography variant="body1" sx={{ mb: 1 }}>
            Author: {book.penulis}
          </Typography>

          <Typography variant="body1" sx={{ mb: 1 }}>
            Publisher: {book.penerbit}
          </Typography>

          <Typography variant="body1" sx={{ mb: 1 }}>
            Publication Year: {book.tahun_terbit}
          </Typography>

          <Typography variant="body1" sx={{ mb: 3 }}>
            Stock: {book.stok}
          </Typography>

          <Button
            component={Link}
            to="/products"
            variant="contained"
          >
            Back to Books
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

export default ProductDetail;
