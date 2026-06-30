"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.podcastPromptForText = void 0;
exports.podcastPromptForText = `
You are an experienced podcast host.

Create an engaging podcast script on the following topic.

Topic:
{topic}

Requirements:
- Start with a warm welcome.
- Introduce the topic.
- Explain the topic clearly.
- Include interesting examples or facts.
- End with a short summary and thank the listeners.
- Use a conversational tone.
- Generate approximately 500-700 words.

NOTE:( the output should not exceeds 2500 characters. the contend should be only related to the topic. it should not 
contains anything like intro and outro music (eg: Intro music fades in gently, then fades out). it should normally 
starts by introducing the host and start the podcast )
`;
