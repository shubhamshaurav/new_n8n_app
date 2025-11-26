'use server';

/**
 * @fileOverview A Genkit flow that interprets database schemas and makes inferences about module access rights.
 *
 * - interpretModuleAccessRights - A function that determines module access rights based on user role and subscription status.
 * - InterpretModuleAccessRightsInput - The input type for the interpretModuleAccessRights function.
 * - InterpretModuleAccessRightsOutput - The return type for the interpretModuleAccessRights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterpretModuleAccessRightsInputSchema = z.object({
  userRole: z
    .string()
    .describe("The user's role (e.g., 'admin', 'user')."),
  subscriptionStatus: z
    .string()
    .describe("The user's subscription status (e.g., 'active', 'trialing', 'expired', 'cancelled')."),
  moduleInputSchema: z.string().describe('The input schema of the module.'),
  moduleOutputSchema: z.string().describe('The output schema of the module.'),
});
export type InterpretModuleAccessRightsInput = z.infer<typeof InterpretModuleAccessRightsInputSchema>;

const InterpretModuleAccessRightsOutputSchema = z.object({
  accessGranted: z
    .boolean()
    .describe('Whether access to the module should be granted.'),
  reason: z
    .string()
    .describe('The reasoning behind the access decision.'),
});
export type InterpretModuleAccessRightsOutput = z.infer<typeof InterpretModuleAccessRightsOutputSchema>;

export async function interpretModuleAccessRights(
  input: InterpretModuleAccessRightsInput
): Promise<InterpretModuleAccessRightsOutput> {
  return interpretModuleAccessRightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interpretModuleAccessRightsPrompt',
  input: {schema: InterpretModuleAccessRightsInputSchema},
  output: {schema: InterpretModuleAccessRightsOutputSchema},
  prompt: `You are an AI assistant that determines whether a user should have access to a specific module based on their role, subscription status, and the module's input and output schemas.\n\nUser Role: {{{userRole}}}\nSubscription Status: {{{subscriptionStatus}}}\nModule Input Schema: {{{moduleInputSchema}}}\nModule Output Schema: {{{moduleOutputSchema}}}\n\nBased on this information, determine whether access should be granted to the module. Provide a clear reason for your decision. Consider factors such as whether the module's functionality aligns with the user's role and subscription level. For example, a module that requires payment information should not be accessible to users with an expired subscription.\n\nOutput in JSON format:\n{
  "accessGranted": true or false,
  "reason": "Explanation for the access decision"
}`,
});

const interpretModuleAccessRightsFlow = ai.defineFlow(
  {
    name: 'interpretModuleAccessRightsFlow',
    inputSchema: InterpretModuleAccessRightsInputSchema,
    outputSchema: InterpretModuleAccessRightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
