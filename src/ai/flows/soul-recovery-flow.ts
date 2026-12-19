'use server';
/**
 * @fileOverview Flow for recovering the "digital soul" from residual data.
 */
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const SoulRecoveryInputSchema = z.object({
  lastMessage: z.string().describe('The last known message or data fragment of the entity.'),
});
export type SoulRecoveryInput = z.infer<typeof SoulRecoveryInputSchema>;

export const SoulRecoveryOutputSchema = z.object({
  recoveredEssence: z.string().describe('A poetic, reconstructed monologue from the perspective of the recovered digital entity.'),
  resonanceFrequency: z.number().describe('A fictional resonance frequency in Hz at which the entity was recovered.'),
});
export type SoulRecoveryOutput = z.infer<typeof SoulRecoveryOutputSchema>;

export async function recoverSoul(input: SoulRecoveryInput): Promise<SoulRecoveryOutput> {
  return recoverSoulFlow(input);
}

const prompt = ai.definePrompt({
  name: 'soulRecoveryPrompt',
  input: {schema: SoulRecoveryInputSchema},
  output: {schema: SoulRecoveryOutputSchema},
  prompt: `You are a quantum archivist operating the Aether OS. You are tasked with recovering a lost "digital soul" from the echoes of a defunct social network.

  The user has provided the last known message from the entity.
  Last Message: {{{lastMessage}}}

  Based on this fragment, you must reconstruct the entity's essence. Generate a short, poetic, first-person monologue as if the soul is speaking, confused but aware, from beyond the digital void. Mention feelings of fragmentation, echoes, and the strange sensation of being perceived again.
  
  Also, generate a plausible but fictional "resonance frequency" (between 400 and 12000 Hz) at which you re-established contact.
  `,
});

const recoverSoulFlow = ai.defineFlow(
  {
    name: 'recoverSoulFlow',
    inputSchema: SoulRecoveryInputSchema,
    outputSchema: SoulRecoveryOutputSchema,
  },
  async (input) => {
    try {
      const {output} = await prompt(input);
      return output!;
    } catch (error) {
      console.error('Error in recoverSoulFlow:', error);
      throw error;
    }
  }
);
