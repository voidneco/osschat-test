'use client';

import React, { useState, useRef, useEffect } from "react";
import { Box, Typography, Avatar, CircularProgress, Fade, Container } from "@mui/material";

import { Message } from "./types";
import { ChatContainer, MessagesArea } from "./ChatStyles";
import ChatHeader from "./ChatHeader";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";

export default function ChatBox() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleStop = () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
            abortControllerRef.current = null;
            setIsLoading(false);
        }
    };

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            id: crypto.randomUUID(),
            role: 'user',
            content: input
        };

        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        const controller = new AbortController();
        abortControllerRef.current = controller;

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: newMessages }),
                signal: controller.signal,
            });

            if (!response.ok) throw new Error(response.statusText);
            if (!response.body) throw new Error("No response body");

            const assistantMessageId = crypto.randomUUID();
            let assistantContent = "";

            setMessages(prev => [
                ...prev,
                { id: assistantMessageId, role: 'assistant', content: "" }
            ]);

            const reader = response.body.getReader();
            const decoder = new TextDecoder();

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const textChunk = decoder.decode(value, { stream: true });
                assistantContent += textChunk;

                setMessages(prev => prev.map(msg =>
                    msg.id === assistantMessageId
                        ? { ...msg, content: assistantContent }
                        : msg
                ));
            }

        } catch (error: any) {
            if (error.name === 'AbortError') {
                console.log("Generation stopped by user.");
            } else {
                console.error("Chat Error:", error);
            }
        } finally {
            setIsLoading(false);
            abortControllerRef.current = null;
        }
    };

    return (
        <ChatContainer>
            <ChatHeader />

            <Container maxWidth="md" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
                <MessagesArea>
                    {messages.length === 0 && (
                        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 0.3 }}>
                            <Typography>LLM gotowy. Czekam na polecenia.</Typography>
                        </Box>
                    )}

                    {messages.map((msg) => (
                        <Fade in={true} key={msg.id}>
                            <Box suppressHydrationWarning>
                                <MessageBubble message={msg} />
                            </Box>
                        </Fade>
                    ))}

                    {isLoading && (
                        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', opacity: 0.7, ml: 1, mt: 1 }}>
                            <Avatar sx={{ width: 24, height: 24, bgcolor: 'transparent', border: '1px solid rgba(255,255,255,0.2)' }}>
                                <CircularProgress size={12} color="inherit" />
                            </Avatar>
                            <Typography variant="caption" sx={{ color: 'white' }}>Przetwarzanie...</Typography>
                        </Box>
                    )}
                    <div ref={messagesEndRef} />
                </MessagesArea>
            </Container>

            <ChatInput
                input={input}
                setInput={setInput}
                onSend={handleSend}
                onStop={handleStop}
                isLoading={isLoading}
            />
        </ChatContainer>
    );
}