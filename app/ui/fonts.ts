import {Instrument_Serif, Monsieur_La_Doulaise} from 'next/font/google';

export const instrumentSerif = Instrument_Serif({
    subsets: ['latin'],
    weight: ['400'],
    style: ['normal', 'italic'],
    variable: '--font-instrument-serif',
});
export const monsieurLaDoulaise = Monsieur_La_Doulaise({
    subsets: ['latin'],
    weight: ['400'],
    variable: '--font-monsieur-la-doulaise',
});