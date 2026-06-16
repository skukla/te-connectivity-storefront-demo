import {
  tagBlock, tagSlot,
} from '../../scripts/te-inspector.js';

export default async function decorate(block) {
  block.textContent = '';

  const cta = document.createElement('a');
  cta.className = 'te-samples__cta';
  cta.href = '#samples';
  cta.textContent = 'Get Free Samples';
  block.append(cta);

  const note = document.createElement('div');
  note.className = 'te-samples__note';
  note.textContent = 'Sign in to request engineering samples for evaluation.';
  block.append(note);

  tagBlock(block, 'Samples (Microservice)');
  tagSlot(cta, 'CTA');
  tagSlot(note, 'Eligibility Note');
}
