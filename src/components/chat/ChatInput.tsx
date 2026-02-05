'use client';

import React from "react";
import { Container, TextField, IconButton } from "@mui/material";
import { alpha } from '@mui/material/styles';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import StopRoundedIcon from '@mui/icons-material/StopRounded';
import { InputWrapper } from "./ChatStyles";

type ChatInputProps = {
    input: string;
    setInput: (val: string) => void;
    onSend: () => void;
    onStop: () => void;
    isLoading: boolean;
};

export default function ChatInput({ input, setInput, onSend, onStop, isLoading }: ChatInputProps) {

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (!isLoading) {
                onSend();
            }
        }
    };

    return (
        <InputWrapper elevation={4}>
            <Container maxWidth="md" sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder={isLoading ? "Generowanie odpowiedzi..." : "Wpisz polecenie (np. 'Włącz światło w salonie')..."}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={isLoading}
                    autoComplete="off"
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            color: 'white',
                            backgroundColor: alpha('#fff', 0.05),
                            borderRadius: '12px',
                            transition: 'all 0.2s',
                            '& fieldset': { borderColor: alpha('#fff', 0.1) },
                            '&:hover fieldset': { borderColor: alpha('#fff', 0.3) },
                            '&.Mui-focused fieldset': { borderColor: '#00e5ff', borderWidth: '1px' },
                            '&.Mui-focused': { backgroundColor: alpha('#fff', 0.1) },
                            '&.Mui-disabled': { opacity: 0.7 }
                        },
                        '& input': { padding: '14px' }
                    }}
                />
                <IconButton
                    onClick={isLoading ? onStop : onSend}
                    disabled={!isLoading && !input.trim()}
                    sx={{
                        width: 50,
                        height: 50,
                        backgroundColor: isLoading ? '#ff1744' : '#00e5ff',
                        color: isLoading ? '#ffffff' : '#001d23',
                        borderRadius: '12px',
                        transition: 'all 0.2s',
                        '&:hover': {
                            backgroundColor: isLoading ? '#d50000' : '#6effff',
                            transform: 'scale(1.05)'
                        },
                        '&:disabled': {
                            backgroundColor: alpha('#fff', 0.1),
                            color: alpha('#fff', 0.2)
                        }
                    }}
                >
                    {isLoading ? <StopRoundedIcon /> : <SendRoundedIcon />}
                </IconButton>
            </Container>
        </InputWrapper>
    );
}