window.MINORTRAVEL_SIGNING = String.raw`
// ==========================================================================
//  TOVAKIN  |  SIGNING INSTRUCTIONS for the Minor Travel and Medical Authorization.
//  Same rules as will-template.js (see the notes at the top of that file).
// ==========================================================================
#! HOW TO SIGN

**Who must be there:** a notary public. [[if has_medical]]The parent[[if two_sign]]s[[end]], the caregiver[[if has_backup]] and the backup caregiver[[end]] each sign in front of a notary.[[else]]The parent[[if two_sign]]s[[end]] sign[[if one_signer]]s[[end]] in front of a notary.[[end]] Bring photo ID.

[[if has_witness]]
**Witnesses:** in {{state}}, two adult witnesses also watch each parent sign the medical power of attorney, then sign it themselves. The caregiver[[if has_backup]] and backup caregiver[[end]] can't be a witness.
[[end]]

[[if any_apart]]
**Signing apart:** people can sign on different days and in different places. Each person signs in front of a notary where they are, using the notary page with that person's name. You can pass one original along, or each sign a separate printed copy. Every copy must be the same, and the signed copies must be kept together.
[[end]]

[[if other_place]]
**Signing in a state we don't have a certificate for:** ask the notary to attach that state's own acknowledgment certificate. Outside the United States, ask the nearest U.S. embassy or consulate about notary services.
[[end]]

[[if child_consents]]
**The child:** your child is 14 or older, so the child signs the medical power of attorney too.
[[end]]

[[if has_medical]]
**Watch the dates:** the medical power of attorney starts only when the last required person signs. It ends on {{medical_end}}, or 60 days after the first parent signs, whichever comes first. [[if sign_after]]To be covered through that date, no parent should sign before {{sign_after}}.[[else]]Sign close to the trip.[[end]]

**Attach:** copies of the front and back of the child's health insurance card, any prescriptions, and the other papers listed in the document.
[[end]]

**Afterward:** the adult or child who is traveling carries the signed originals. Keep a copy at home. The travel consent and the medical power of attorney can be used separately.

**Traveling abroad:** entry rules vary by country. Check with the embassy of each country you'll visit before you go.

If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.
`;
