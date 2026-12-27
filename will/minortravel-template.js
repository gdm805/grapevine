window.MINORTRAVEL_TEMPLATE = String.raw`
// ==========================================================================
//  TOVAKIN  |  MINOR TRAVEL AND MEDICAL AUTHORIZATION
//  Two parts, signed separately so each can be used on its own:
//    Part 1  Consent for a minor to travel (every state)
//    Part 2  Power of attorney for the child's medical care (left out in the states in MINOR_TRAVEL_ONLY in
//            js/will.js, and when the child travels with a parent)
//  The notary certificates and witness blocks are in will/minortravel-state-text.js.
//  Same template rules as will/will-template.js (see the notes at the top of that file).
// ==========================================================================
@set draft_watermark = yes
@set draft_label = Preview - Not for Signing

@center **CONSENT FOR A MINOR TO TRAVEL**

@line Child: {{child}}, born {{child_dob}}[[if child_birthplace]] in {{child_birthplace}}[[end]]
[[if passport]]@line Passport: {{passport}}[[end]]
@line Home address: {{child_address}}
@line Parent or guardian: {{p1}}, {{p1_contact}}
[[if two_named]]@line [[if with_parent]]Traveling parent or guardian[[else]]Parent or guardian[[end]]: {{p2}}, {{p2_contact}}[[end]]
[[if travel_with=ADULT]]@line Traveling with: {{adult}}, {{adult_rel}}, {{adult_phone}}[[end]]
[[if travel_with=ALONE]]@line Traveling: alone[[if carrier]] on {{carrier}}[[end]], met by {{adult}}, {{adult_rel}}, {{adult_phone}}, {{adult_address}}[[end]]
@line Trip: {{destinations}}, from {{depart}} to {{return}}[[if flights]]. {{flights}}[[end]]
[[if staying]]@line Staying at: {{staying}}[[end]]

I am the child's parent or legal guardian and have the legal right to consent to this travel. I acknowledge that my child is traveling [[if abroad]]outside the country [[end]][[if travel_with=ALONE]]alone[[elif travel_with=PARENT]]with the parent or guardian named above[[else]]with the adult named above[[end]] with my permission.

This consent covers reasonable changes caused by delay, weather, illness or emergency. It ends when the child returns home, and no later than {{travel_end}}, unless I cancel it sooner in writing. I know of no court order that prohibits this trip or requires permission I don't have.

This consent does not change custody, allow anyone to apply for a passport for the child, or give anyone authority over medical care.

[[if parents_apart]]
Each parent may sign a separate copy of this consent. The signed copies together are one document, and the child or the adult traveling with the child should carry all of them.
[[end]]

[[if one_signer]]
I am the only parent signing because {{one_reason_travel}}.
[[end]]

@line Signature: ________________________________________________
@line {{p1}}
@line Date: ______________________

[[if two_sign]]
@line Signature: ________________________________________________
@line {{p2}}
@line Date: ______________________
[[end]]

[[each travel_blocks]]
[[include minortravel_notary]]
[[end]]

[[if has_medical]]
[[pagebreak]]

@center **MEDICAL POWER OF ATTORNEY FOR A MINOR**

This document lets the adult you choose get medical care for your child while the child is with them. You keep all of your rights as a parent.

#! The Child

@line Full legal name: {{child}}
@line Date of birth: {{child_dob}}
@line Home address: {{child_address}}
@line Home state: {{state}}

#! The Parents

@line Parent or guardian: {{p1}}
@line Address: {{p1_address}}
@line Phone, day and night: {{p1_phone}}

[[if two_sign]]
@line Parent or guardian: {{p2}}
@line Address: {{p2_address}}
@line Phone, day and night: {{p2_phone}}
[[end]]

In this document, "I" means each parent or legal guardian who signs.

#! The Caregiver

@line Full legal name: {{caregiver}}
@line Relationship to the child: {{caregiver_rel}}
@line Address: {{caregiver_address}}
@line Phone, day and night: {{caregiver_phone}}

[[if has_backup]]
@line Backup caregiver: {{backup}}
@line Relationship to the child: {{backup_rel}}
@line Address: {{backup_address}}
@line Phone, day and night: {{backup_phone}}

In this document, "caregiver" means the backup caregiver whenever the backup is acting.
[[end]]

#! Appointment

(a) I appoint the caregiver as my agent and attorney-in-fact, and I delegate to the caregiver my power to make the decisions described below for my child.

(b) This is a power of attorney under the law of {{state}}. It is also my written consent for the caregiver to act in my place, and my written authorization to health care providers to treat my child on the caregiver's consent.

[[if home_state=NEVADA]]
(c) On the date I sign, I also appoint {{caregiver}} as the child's short-term guardian under NRS 159A.205, with only the powers given in this document and only until the end date stated in this document.
[[end]]

[[if has_backup]]
[[if home_state=NEVADA]](d)[[else]](c)[[end]] If the first caregiver is unavailable, unable or unwilling to act, I appoint the backup caregiver with the same powers and limits. Only one of them acts at a time. A provider may rely on the backup's signed statement that the first caregiver is not available.
[[end]]

#! What the Caregiver May Do

While the child is in the caregiver's care, the caregiver may:

- consent to emergency and urgent medical, dental, surgical and mental health care that a licensed provider recommends, including tests, anesthesia, medication, blood products, hospital admission and ambulance transport;
[[if routine_care]]
- consent to routine care for minor illness or injury;
[[end]]
- give the child the medications listed in this document;
- speak with the child's providers and make the decisions reasonably needed to carry out this authority; and
- arrange for the child to be released from a provider into the caregiver's care.

[[if has_activities]]
I also allow the caregiver to give permission for the child to take part in these activities: {{activities}}. This lets the caregiver sign permission forms. It does not let the caregiver give up the child's or my legal claims.[[if no_activities]] Activities not allowed: {{no_activities}}.[[end]]
[[end]]

The caregiver will try to reach me before consenting to care, unless waiting could harm the child. A provider does not need to confirm that the caregiver tried to reach me.

If I can be reached, my decision controls over the caregiver's.

#! What the Caregiver May Not Do

The caregiver may not:

- consent to the child's marriage or adoption;
- consent to an abortion for the child;
- consent to ending anyone's parental rights;
- consent to the child's enlistment in the armed forces;
- place the child in a foster home, group home or inpatient treatment facility;
- consent to experimental treatment, or to elective surgery that can safely wait until I am reached; or
- give this authority to anyone else.

My other instructions or limits: {{limits}}.

#! When It Starts and Ends

(a) This authority starts on the date the last required person signs.

(b) This authority ends on **{{medical_end}}**, or 60 days after the first parent signs, whichever comes first.

(c) It ends sooner if I revoke it in writing, if a court orders it, or if the child turns 18.

(d) If I die or cannot make decisions during this period, this authority continues until the end date only as far as the law of {{state}} allows.

(e) To revoke, I will give signed written notice to the caregiver, to the other parent, and to any provider I know is relying on this document. Actions taken before notice arrives remain valid.

#! My Statements as a Parent

(a) I am the child's parent or legal guardian and have the legal right to make medical decisions for the child.

(b) No court order in any place now in effect prohibits me from giving this authority.

(c) No court has placed the child with someone other than me, and my parental rights have not been ended or surrendered.

(d) Everyone with legal custody of the child has signed below[[if one_signer]], unless the reason stated in the next paragraph applies[[end]].

[[if one_signer]]
(e) I am the only parent signing because {{one_reason_medical}}.
[[end]]

[[if one_signer]](f)[[else]](e)[[end]] This document does not change custody, visitation or child support, and it does not affect the other parent's rights.

[[if one_signer]](g)[[else]](f)[[end]] I am not giving up or abandoning my child. The child will return to my care when this authority ends or when I ask.

#! Health Information

(a) I authorize any physician, hospital, clinic, pharmacy, laboratory, health plan or other person holding my child's health information to share it with the caregiver, by any lawful method, for the purpose of getting care for my child and paying for it.

(b) This includes diagnosis, treatment, medication, test, immunization, billing and insurance information. It does not include psychotherapy notes, or records that by law need a separate, more specific authorization.

(c) This authorization ends when the caregiver's authority ends. I may revoke it in writing at any time, except to the extent someone has already relied on it.

(d) A provider may not require this authorization as a condition of treatment, payment, enrollment or eligibility for benefits, except as the law permits.

(e) Information shared with the caregiver may be shared again and may no longer be protected by the HIPAA Privacy Rule.

#! Costs and Reliance

(a) As between the caregiver and me, I am responsible for the cost of my child's care. The caregiver does not become personally responsible just by signing consent forms as my agent.

(b) The caregiver is not paid for acting under this document.

(c) Anyone may rely on this document, or an accurate copy or electronic copy, unless they know it has ended or been revoked.

(d) The law of {{state}} governs this document.

[[if any_apart]]
(e) Each person may sign a separate copy of this document. The signed copies together are one document. It takes effect only when every required person has signed a copy, and the caregiver should carry all of the signed copies.
[[end]]

#! Medical Facts for Providers

@line Allergies: {{m_allergies}}
@line Medications and doses: {{m_medications}}
@line Conditions, past surgeries and special needs: {{m_conditions}}
@line Date of last tetanus shot, if known: {{m_tetanus}}
@line Regular doctor: {{m_doctor}}
@line Dentist: {{m_dentist}}
@line Health insurance: {{m_insurance}}
@line Another emergency contact: {{m_contact}}

**Attach to this document:**

@line ☐ A copy of the front and back of the child's health insurance card
@line ☐ A copy of any prescriptions, with instructions for giving each medicine
@line ☐ Emergency steps for any allergy or condition listed above
[[if custody_order]]@line ☐ A copy of the custody order[[end]]

#! Signatures

The parent[[if two_sign]]s[[end]], the caregiver[[if has_backup]] and the backup caregiver[[end]] sign in front of a notary.[[if has_witness]] Two witnesses watch each parent sign, then sign themselves.[[end]]

@sub Parent[[if two_sign]]s[[end]]

@line Signature: ________________________________________________
@line {{p1}}
@line Date: ______________________

[[if two_sign]]
@line Signature: ________________________________________________
@line {{p2}}
@line Date: ______________________

By signing, each parent also gives written consent to the other parent's appointment of the caregiver.
[[end]]

@sub Caregiver's Acceptance

I am at least 18. I have read this document and accept this appointment. I will act in the child's best interests, follow the parents' instructions, and return the child to a parent when my authority ends or when a parent asks.

@line Signature: ________________________________________________
@line {{caregiver}}, Caregiver
@line Date: ______________________

[[if has_backup]]
The backup caregiver makes the same statements and accepts the appointment as backup.

@line Signature: ________________________________________________
@line {{backup}}, Backup Caregiver
@line Date: ______________________
[[end]]

[[if child_consents]]
@sub Child's Consent

I am at least 14 and I agree to this appointment.

@line Signature: ________________________________________________
@line {{child}}
@line Date: ______________________
[[end]]

[[each witness_blocks]]
[[include minortravel_witnesses]]
[[end]]

[[each medical_blocks]]
[[include minortravel_notary]]
[[end]]
[[end]]
`;
