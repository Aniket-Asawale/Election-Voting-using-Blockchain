import React, { useEffect, useState } from "react";
import { Alert, Button, Divider, Paper, TextField, Typography, Chip } from "@mui/material";
import { Box, Container } from "@mui/system";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

const Result = ({
    voting,
    setLoading,
    getBallotDetails,
    state,
    ballot,
    choices,
    getChoices,
    getCurrentState,
    contract,
    setContract,
}) => {
    const [result, setResult] = useState([]);
    const [winner, setWinner] = useState(null);

    const getResult = async (choice) => {
        const vote = await voting.methods.getVote(choice).call();
        return parseInt(vote);
    };

    const getAllResult = async () => {
        setLoading(true);
        let votes = [];
        for (let i = 0; i < choices.length; i++) {
            const ele = choices[i];
            const res = await getResult(ele);
            votes.push({ name: ele, vote: res });
        }
        setResult(votes);
        
        // Determine the winner
        if (votes.length > 0) {
            // Find the highest vote count
            const maxVote = Math.max(...votes.map(v => v.vote));
            
            // Find all choices with the highest vote count
            const winners = votes.filter(v => v.vote === maxVote);
            
            if (winners.length === 1) {
                // Clear winner
                setWinner(winners[0]);
            } else if (maxVote > 0) {
                // Tie between multiple choices
                setWinner({ name: "Tie between " + winners.map(w => w.name).join(" and "), vote: maxVote });
            } else {
                // No votes cast
                setWinner({ name: "No votes cast", vote: 0 });
            }
        } else {
            setWinner(null);
        }
        
        setLoading(false);
    };

    useEffect(() => {
        if (contract && ballot.address) {
            getChoices();
            getCurrentState();
        }
    }, [getChoices, ballot, contract, getCurrentState]);

    return (
        <Container>
            <Box my={2}>
                <Paper>
                    <Box py={1}>
                        <Typography variant="h4" fontWeight="bold" textAlign="center">
                            Get Ballot
                        </Typography>
                    </Box>
                    <Divider />
                    <Box margin={2} paddingY={2}>
                        <form onSubmit={getBallotDetails}>
                            <Box my={2}>
                                <TextField
                                    value={contract}
                                    name="name"
                                    id="outlined-basic"
                                    label="Ballot Address"
                                    variant="outlined"
                                    onChange={(e) => setContract(e.target.value)}
                                    fullWidth
                                />
                            </Box>
                            {ballot.name && ballot.address && ballot.proposal && (
                                <Box my={2} display="flex" justifyContent="space-between">
                                    <Box>
                                        <Typography variant="h6" fontWeight="bold">
                                            Ballot Name
                                        </Typography>
                                        <Typography>{ballot.name}</Typography>
                                    </Box>
                                    <Box>
                                        <Typography variant="h6" fontWeight="bold">
                                            Proposal
                                        </Typography>
                                        <Typography>{ballot.proposal}</Typography>
                                    </Box>
                                    <Box>
                                        <Typography variant="h6" fontWeight="bold">
                                            Ballot Address
                                        </Typography>
                                        <Typography>{ballot.address}</Typography>
                                    </Box>
                                </Box>
                            )}
                            {state === 1 && (
                                <Box mb={2}>
                                    <Alert severity="warning">Voting hasn't ended yet.</Alert>
                                </Box>
                            )}
                            <Box>
                                <Button variant="contained" type="submit" fullWidth>
                                    Get Ballot
                                </Button>
                            </Box>
                        </form>
                    </Box>
                </Paper>

                {state === 2 && (
                    <Paper>
                        <Box padding={2} pb={0}>
                            <Box py={1}>
                                <Typography variant="h4" fontWeight="bold" textAlign="center">
                                    Result
                                </Typography>
                            </Box>
                            <Box py={2}>
                                <Button variant="contained" type="submit" fullWidth onClick={getAllResult}>
                                    Get Result
                                </Button>
                            </Box>
                            {result?.length !== 0 && (
                                <>
                                    <Divider />
                                    {winner && (
                                        <Box mt={2} display="flex" justifyContent="center" alignItems="center">
                                            <Chip 
                                                icon={<EmojiEventsIcon />} 
                                                label={winner.name === "No votes cast" ? "No votes cast" : 
                                                       winner.name.startsWith("Tie") ? winner.name : 
                                                       `Winner: ${winner.name} with ${winner.vote} votes!`}
                                                color={winner.name === "No votes cast" ? "default" : 
                                                       winner.name.startsWith("Tie") ? "primary" : "success"}
                                                variant="outlined"
                                                sx={{ 
                                                    padding: "20px 10px", 
                                                    fontSize: "1.2rem",
                                                    fontWeight: "bold",
                                                    '& .MuiChip-icon': { fontSize: 24 }
                                                }}
                                            />
                                        </Box>
                                    )}
                                    <Box margin={2} paddingY={2} display="flex" justifyContent="space-between">
                                        {result.map((val, ind) => {
                                            const isWinner = winner && !winner.name.startsWith("Tie") && winner.name === val.name;
                                            return (
                                                <Box key={ind} sx={isWinner ? { 
                                                    padding: "10px", 
                                                    borderRadius: "8px",
                                                    boxShadow: "0 0 10px rgba(76, 175, 80, 0.5)"
                                                } : {}}>
                                                    <Typography variant="h6" fontWeight="bold" color={isWinner ? "success.main" : "inherit"}>
                                                        {val?.name} {isWinner && <EmojiEventsIcon color="success" />}
                                                    </Typography>
                                                    <Typography>{val?.vote} votes</Typography>
                                                </Box>
                                            );
                                        })}
                                    </Box>
                                </>
                            )}
                        </Box>
                    </Paper>
                )}
            </Box>
        </Container>
    );
};

export default Result;
