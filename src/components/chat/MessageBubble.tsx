'use client';

import {
    Box,
    Typography,
    Paper,
    useTheme,
    CircularProgress,
} from "@mui/material";
import { alpha } from '@mui/material/styles';
import { Message } from "./types";

type MessageBubbleProps = {
    message: Message;
};

export default function MessageBubble({ message }: MessageBubbleProps) {
    const isUser = message.role === 'user';
    const theme = useTheme();

    const isLoading = !isUser && !message.content;

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: isUser ? 'flex-end' : 'flex-start',
                alignItems: 'flex-start',
                gap: 2,
                maxWidth: '100%',
            }}
        >
            <Box sx={{ maxWidth: isUser ? '70%' : '80%', minWidth: '10%' }}>
                <Paper
                    elevation={0}
                    sx={{
                        p: 2.5,
                        borderRadius: isUser ? '24px 24px 4px 24px' : '4px 24px 24px 24px',
                        background: isUser
                            ? `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`
                            : alpha(theme.palette.common.white, 0.05),
                        border: !isUser ? `1px solid ${alpha(theme.palette.common.white, 0.1)}` : 'none',
                        color: 'white',
                        boxShadow: isUser ? '0 4px 20px rgba(0,0,0,0.2)' : 'none',
                    }}
                >
                    {isLoading ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CircularProgress size={16} sx={{ color: alpha(theme.palette.common.white, 0.5) }} />
                            <Typography variant="caption" sx={{ color: alpha(theme.palette.common.white, 0.5) }}>
                                Myślę...
                            </Typography>
                        </Box>
                    ) : (
                        <Typography
                            variant="body1"
                            sx={{
                                lineHeight: 1.6,
                                whiteSpace: 'pre-wrap',
                                '& strong': { fontWeight: 600, color: theme.palette.primary.light }
                            }}
                        >
                            {message.content}
                        </Typography>
                    )}
                </Paper>
            </Box>
        </Box>
    );
}