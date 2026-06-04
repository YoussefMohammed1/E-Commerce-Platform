import { useEffect, useState } from "react";
import {
    Grid,
    Card,
    CardMedia,
    CardContent,
    CardActions,
    Typography,
    Button,
    Container,
    CircularProgress,
    Box,
} from "@mui/material";
import GridViewIcon from "@mui/icons-material/GridView";
import { useNavigate } from "react-router-dom";

export default function Categories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost/online_shop/public/api/categories")
            .then((res) => res.json())
            .then((data) => {
                setCategories(data.data);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" style={{marginTop: "100px"}}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container style={{marginTop: "100px"}}>
            <Typography variant="h4" mb={3}>
                Categories
            </Typography>

            <Grid container spacing={3} sx={{ mt: 2 }}>
                {categories.map((category) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={category.id}>
                        <Card>
                            <CardMedia
                                component="img"
                                height="400"
                                image={`${category.image}`}
                                alt={category.category_name}
                                
                            />

                            <CardContent>
                                <Typography variant="h6">
                                    {category.category_name}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {category.product_count} products
                                </Typography>
                            </CardContent>

                            <CardActions>
                                <Button
                                    variant="contained"
                                    startIcon={<GridViewIcon />}
                                    fullWidth
                                    onClick={() => navigate(`/categories/${category.id}/${category.category_name}`)}
                                >
                                    Browse
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}