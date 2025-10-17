import { Box, Button, Container, Grid, Typography, Card, CardContent } from "@mui/material";
import { HowToVote, Security, Speed, Devices } from "@mui/icons-material";
import React from "react";
import { NavLink } from "react-router-dom";
import indiaVotingImage from "../images/india-voting.svg";

const Home = () => {
    return (
        <Box className="home">
            {/* Hero Section */}
            <Box className="hero-section" display="flex" width="100%" alignItems="center" justifyContent="center">
                <Box className="wrapper" sx={{ backgroundImage: `url(${indiaVotingImage})` }}>
                    <Box className="glow" data-text="Glow">
                        Web3.0 Voting App
                    </Box>
                    {/* <Box className="glow-shadow" aria-hidden="true">
                        Welcome
                    </Box> */}
                    <Box className="hero-buttons" sx={{ position: 'relative', zIndex: 10, mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
                        <Button 
                            component={NavLink} 
                            to="/ballot" 
                            variant="contained" 
                            color="primary" 
                            size="large"
                            startIcon={<HowToVote />}
                        >
                            Create Ballot
                        </Button>
                        <Button 
                            component={NavLink} 
                            to="/voting" 
                            variant="outlined" 
                            color="primary" 
                            size="large"
                        >
                            Vote Now
                        </Button>
                    </Box>
                </Box>
            </Box>

            {/* Features Section */}
            <Container maxWidth="lg" sx={{ py: 8 }}>
                <Typography variant="h4" component="h2" align="center" gutterBottom sx={{ mb: 6 }}>
                    Secure, Transparent & Decentralized Voting
                </Typography>
                
                <Grid container spacing={4}>
                    <Grid item xs={12} sm={6} md={3}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '0.3s', '&:hover': { transform: 'translateY(-10px)', boxShadow: 6 } }}>
                            <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                                <Security sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                                <Typography gutterBottom variant="h5" component="h3">
                                    Secure
                                </Typography>
                                <Typography>
                                    Blockchain technology ensures your vote is secure and tamper-proof.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '0.3s', '&:hover': { transform: 'translateY(-10px)', boxShadow: 6 } }}>
                            <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                                <HowToVote sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                                <Typography gutterBottom variant="h5" component="h3">
                                    Transparent
                                </Typography>
                                <Typography>
                                    All votes are recorded on the blockchain and can be verified by anyone.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '0.3s', '&:hover': { transform: 'translateY(-10px)', boxShadow: 6 } }}>
                            <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                                <Speed sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                                <Typography gutterBottom variant="h5" component="h3">
                                    Fast
                                </Typography>
                                <Typography>
                                    Quick ballot creation and voting process with real-time results.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '0.3s', '&:hover': { transform: 'translateY(-10px)', boxShadow: 6 } }}>
                            <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                                <Devices sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                                <Typography gutterBottom variant="h5" component="h3">
                                    Accessible
                                </Typography>
                                <Typography>
                                    Vote from anywhere using your web browser and MetaMask wallet.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Container>

            {/* How It Works Section */}
            <Box sx={{ bgcolor: 'background.paper', py: 8 }}>
                <Container maxWidth="lg">
                    <Typography variant="h4" component="h2" align="center" gutterBottom sx={{ mb: 6 }}>
                        How It Works
                    </Typography>
                    
                    <Grid container spacing={4}>
                        <Grid item xs={12} md={4}>
                            <Box sx={{ textAlign: 'center', p: 2 }}>
                                <Typography variant="h1" color="primary" sx={{ mb: 2 }}>1</Typography>
                                <Typography variant="h5" gutterBottom>Create a Ballot</Typography>
                                <Typography>Set up your ballot with a title, proposal, and add voting choices.</Typography>
                            </Box>
                        </Grid>
                        
                        <Grid item xs={12} md={4}>
                            <Box sx={{ textAlign: 'center', p: 2 }}>
                                <Typography variant="h1" color="primary" sx={{ mb: 2 }}>2</Typography>
                                <Typography variant="h5" gutterBottom>Add Voters</Typography>
                                <Typography>Add eligible voters by their Ethereum wallet addresses.</Typography>
                            </Box>
                        </Grid>
                        
                        <Grid item xs={12} md={4}>
                            <Box sx={{ textAlign: 'center', p: 2 }}>
                                <Typography variant="h1" color="primary" sx={{ mb: 2 }}>3</Typography>
                                <Typography variant="h5" gutterBottom>Start Voting</Typography>
                                <Typography>Begin the voting process and share the contract address with voters.</Typography>
                            </Box>
                        </Grid>
                    </Grid>
                    
                    <Box sx={{ textAlign: 'center', mt: 6 }}>
                        <Button 
                            component={NavLink} 
                            to="/ballot" 
                            variant="contained" 
                            color="primary" 
                            size="large"
                        >
                            Get Started Now
                        </Button>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
};

export default Home;
