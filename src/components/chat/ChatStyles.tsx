'use client';

import { Box, Paper, styled, alpha } from "@mui/material";

export const ChatContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    backgroundColor: '#00151a',
    color: theme.palette.common.white,
}));

export const MessagesArea = styled(Box)({
    flexGrow: 1,
    overflowY: 'auto',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    '&::-webkit-scrollbar': {
        width: '6px',
    },
    '&::-webkit-scrollbar-track': {
        background: 'transparent',
    },
    '&::-webkit-scrollbar-thumb': {
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '3px',
    },
});

export const InputWrapper = styled(Paper)(({ theme }) => ({
    padding: '16px 24px',
    backgroundColor: alpha('#00151a', 0.8),
    backdropFilter: 'blur(12px)',
    borderTop: `1px solid ${alpha(theme.palette.common.white, 0.08)}`,
    display: 'flex',
    alignItems: 'flex-end',
    gap: '12px',
    borderRadius: 0,
}));

export const StyledJsonPre = styled('pre')({
    fontFamily: '"Fira Code", "Roboto Mono", monospace',
    fontSize: '0.8rem',
    color: '#a5b3ce',
    margin: 0,
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-all',
});