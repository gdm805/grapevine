window.MINORTRAVEL_SHARED = {
notary: String.raw`
// ==========================================================================
//  TOVAKIN  |  MINOR TRAVEL AND MEDICAL AUTHORIZATION: notary certificates and witness blocks, by state.
//  Notary certificates: the same wording as the individual acknowledgments in will/trust-state-text.js, with the
//  signers' names filled in ({{block_signers}}). If one changes there, change it here too.
//  js/will.js makes one certificate for each signing (block_state, block_signers, block_doc).
//  A signing outside the states below prints a short note asking for that state's own certificate.
// ==========================================================================

[[if block_state=ALASKA]]

@sub Notary Acknowledgment

// Alaska, AS 09.63.100(a)(1) (individual acknowledgment); seal and expiration per AS 09.63.100(b)
@line State of Alaska
@line ____________________________ Judicial District (or County of ____________________ or Municipality of ____________________)
@line The foregoing instrument was acknowledged before me this ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line Signature of Person Taking Acknowledgment
@line ________________________________________
@line Title or Rank
@line ________________________________________
@line Serial Number, if any
@line My Commission Expires: ____________________
@line (Seal)

[[elif block_state=ARKANSAS]]

@sub Notary Acknowledgment

// Arkansas, Ark. Code 16-47-107(b) (individual acknowledgment); seal and expiration per Ark. Code 21-14-107, 21-14-108
@line State of Arkansas
@line County of ____________________________
@line On this ______ day of __________________, 20____, before me, a Notary Public, (or before any officer within this State or without the State now qualified under existing law to take acknowledgments), appeared the within named {{block_signers}}, to me personally well known (or satisfactorily proven to be such person), who stated and acknowledged that [he, she, or they] had so signed, executed and delivered said foregoing instrument for the consideration, uses and purposes therein mentioned and set forth.
@line IN TESTIMONY WHEREOF, I have hereunto set my hand and official seal this ______ day of __________________, 20____
@line ________________________________________
@line (Notary Public)
@line My Commission Expires: ____________________
@line (Seal)

[[elif block_state=DELAWARE]]

@sub Notary Acknowledgment

// Delaware short form, 29 Del. C. 4329 (individual capacity)
@line State of Delaware
@line County of ____________________________
@line This record was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line Signature of notarial officer
@line Stamp
@line [____________________]
@line Title of office
@line [My commission expires: ____________________]

[[elif block_state=DISTRICT_COLUMBIA]]

@sub Notary Acknowledgment

// District of Columbia short form, D.C. Code 1-1231.15 (individual capacity)
@line District of Columbia
@line This record was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line Signature of notarial officer
@line [Seal]
@line [____________________]
@line Title of office
@line [My commission expires: ____________________]

[[elif block_state=HAWAII]]

@sub Notary Acknowledgment

// Hawaii, HRS 502-41 (form 6) and 502-42 (individual acknowledgment); certificate elements per HRS 456-21
@line State of Hawaii
@line City and County of / County of ____________________________
@line On ____________________ (insert date), before me personally appeared {{block_signers}}, to me personally known, who, being by me duly sworn (or affirmed), did say that such person executed the foregoing instrument as the free act and deed of such person, and if applicable in the capacity shown, having been duly authorized to execute such instrument in such capacity.
@line ________________________________________
@line Notary Public, State of Hawaii
@line Printed Name: ____________________________
@line ______________ Judicial Circuit
@line My Commission Expires: ____________________
@line (Seal)
@line Doc. Date: __________________   # Pages: ______
@line Document Description: {{block_doc}}

[[elif block_state=IDAHO]]

@sub Notary Acknowledgment

// Idaho short form, Idaho Code 51-116(1) (individual capacity)
@line State of Idaho
@line County of ____________________________
@line This record was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line Signature of notary public
@line (Stamp)
@line My commission expires: ____________________

[[elif block_state=INDIANA]]

@sub Notary Acknowledgment

// Indiana, IC 33-42-9-12 (individual acknowledgment; certificate elements per 33-42-9-12(a)-(b))
@line State of Indiana
@line County of ____________________________
@line This record was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line Signature of notarial officer
@line Printed name: ____________________________
@line Title of office: ________________________________
@line Commission number: ____________________
@line My commission expires: ____________________
@line Indiana county of commission (or of employment, if a nonresident): ____________________
@line (Seal)

[[elif block_state=IOWA]]

@sub Notary Acknowledgment

// Iowa short form, Iowa Code 9B.16(1) (individual capacity)
@line State of Iowa
@line County of ____________________________
@line This record was acknowledged before me on ____________________ (Date) by {{block_signers}}.
@line ________________________________________
@line Signature of notarial officer
@line Stamp
@line [____________________]
@line Title of office
@line [My commission expires: ____________________]

[[elif block_state=KANSAS]]

@sub Notary Acknowledgment

// Kansas short form, K.A.R. 7-43-17(a)(1) (individual capacity)
@line State of Kansas
@line County of ____________________________
@line This record was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line Signature of notarial officer
@line [official Stamp]
@line ________________________________________
@line Title of office
@line My commission expires: ____________________

[[elif block_state=MAINE]]

@sub Notary Acknowledgment

// Maine short form, 4 M.R.S. 1917(1) (individual capacity); printed name required by 1916(1)(F)
@line State of Maine
@line County of ____________________________
@line This record was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line Signature of notarial officer
@line Stamp or printed name ____________________
@line [____________________]
@line Title of office
@line [My commission expires: ____________________]

[[elif block_state=MARYLAND]]

@sub Notary Acknowledgment

// Maryland short form, State Gov't 18-216(b) (individual capacity)
@line State of Maryland.
@line County of ____________________________.
@line This record was acknowledged before me on the _____ day of ____________________, 20____ by {{block_signers}}.
@line ________________________________________
@line Signature of notarial officer
@line Title of office
@line Stamp
@line My commission expires: ____________________

[[elif block_state=MASSACHUSETTS]]

@sub Notary Acknowledgment

// M.G.L. c. 222, 15(b) acknowledgment; printed name and expiration per c. 222, 8(a)
@line On this ______ day of ____________________, 20____, before me, the undersigned notary public, {{block_signers}} personally appeared, proved to me through satisfactory evidence of identification, which were ____________________________, to be the person whose name is signed on the preceding or attached document, and acknowledged to me that (he) (she) signed it voluntarily for its stated purpose.
@line ________________________________________
@line (official signature and seal of notary public)
@line Printed name: ________________________________
@line My commission expires: ____________________
@line (Seal)

[[elif block_state=MICHIGAN]]

@sub Notary Acknowledgment

// Michigan Law on Notarial Acts; no statutory short form; MCL 55.287(2) statements
@line State of Michigan
@line County of ____________________________
@line Acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line Signature of notary public
@line Printed name of notary public (exactly as on commission application): ________________________________
@line Notary public, State of Michigan, County of ____________________.
@line My commission expires ____________________.
@line Acting in the County of ____________________.
@line Date of notarial act: ____________________

[[elif block_state=MONTANA]]

@sub Notary Acknowledgment

// Montana short form, MCA 1-5-610(1) (individual capacity)
@line State of Montana
@line County of ____________________________
@line This record was acknowledged before me on (date) ____________________ by {{block_signers}}.
@line ________________________________________
@line (Signature of notarial officer)
@line (Official Stamp)
@line ________________________________________
@line (Printed name and title of officer (if not shown in stamp))

[[elif block_state=NEBRASKA]]

@sub Notary Acknowledgment

// Nebraska Statutory Short Form of Acknowledgment, Neb. Rev. Stat. 64-206(1)
@line State of Nebraska.
@line County of ____________________________.
@line The foregoing instrument was acknowledged before me this ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line (Signature of Person Taking Acknowledgment)
@line ________________________________________
@line (Title or Rank)
@line ________________________________________
@line (Serial Number, if any)
@line (Seal)
@line My commission expires: ____________________

[[elif block_state=NEVADA]]

@sub Notary Acknowledgment

// Nevada short form, NRS 240.166 (individual capacity)
@line State of Nevada
@line County of ____________________________
@line This instrument was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line (Signature of notarial officer)
@line (Seal, if any)
@line ________________________________________
@line (Title and rank (optional))

[[elif block_state=NEW_MEXICO]]

@sub Notary Acknowledgment

// New Mexico short form, NMSA 1978 § 14-14A-15(A) (individual capacity); commission number required by § 14-14A-14(A)(5)
@line State of New Mexico
@line County of ____________________________
@line This record was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line Signature of notarial officer
@line Stamp
@line ________________________________________
@line Title of office
@line Commission number: ____________________
@line My commission expires: ____________________

[[elif block_state=NEW_YORK]]

@sub Notary Acknowledgment

// New York uniform form, Real Property Law § 309-a(1), word for word; notary's printed details per Executive Law § 137
@line State of New York }ss.:
@line County of ____________________________}
@line On the _____ day of ____________________ in the year ________ before me, the undersigned, personally appeared {{block_signers}}, personally known to me or proved to me on the basis of satisfactory evidence to be the individual(s) whose name(s) is (are) subscribed to the within instrument and acknowledged to me that he/she/they executed the same in his/her/their capacity(ies), and that by his/her/their signature(s) on the instrument, the individual(s), or the person upon behalf of which the individual(s) acted, executed the instrument.
@line ________________________________________
@line (Signature and office of individual taking acknowledgement.)
@line Printed name: ____________________________
@line Notary Public State of New York
@line Qualified in ____________________ County
@line Registration No.: ____________________
@line My commission expires: ____________________

[[elif block_state=NORTH_DAKOTA]]

@sub Notary Acknowledgment

// North Dakota short form, N.D.C.C. § 44-06.1-19(1) (individual capacity)
@line State of North Dakota
@line County of ____________________________
@line This record was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line Signature of notarial officer
@line Stamp [____________________]
@line ________________________________________
@line Title of office
@line [My commission expires: ____________________.]

[[elif block_state=OKLAHOMA]]

@sub Notary Acknowledgment

// Oklahoma short form, 49 O.S. § 119(1) (individual capacity); seal, commission number and expiration, 49 O.S. § 5(A)
@line State of Oklahoma
@line County of ____________________________
@line This instrument was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line (Signature of notarial officer)
@line (Seal, if any)
@line ________________________________________
@line Title (and Rank)
@line (My commission expires: ____________________)
@line Commission No.: ____________________

[[elif block_state=OREGON]]

@sub Notary Acknowledgment

// Oregon short form, ORS 194.285(1) (individual capacity)
@line State of Oregon
@line County of ____________________________
@line This record was acknowledged before me on (date) ____________________ by {{block_signers}}.
@line Signature of notarial officer: ________________________________________
@line Stamp (if required):
@line Title of office: ____________________________
@line My commission expires: ____________________

[[elif block_state=SOUTH_CAROLINA]]

@sub Notary Acknowledgment

// South Carolina statutory short form, S.C. Code § 26-3-70(1); name, seal and expiration, §§ 26-1-60, 26-1-90(B)
@line State of South Carolina
@line County of ____________________________
@line The foregoing instrument was acknowledged before me this ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line (Signature of Person Taking Acknowledgment)
@line ________________________________________
@line (Title or Rank)
@line ________________________________________
@line (Serial Number, if any)
@line Printed name: ____________________________
@line My commission expires: ____________________
@line (Seal)

[[elif block_state=SOUTH_DAKOTA]]

@sub Notary Acknowledgment

// South Dakota form, SDCL § 18-5-8 (individual); officer's name, seal, title and expiration, § 18-5-13
@line State of South Dakota
@line County of ____________________________
@line On this the _____ day of ____________________, 20____, before me, ____________________________, the undersigned officer, personally appeared {{block_signers}}, known to me or satisfactorily proven to be the person whose name ____________________ subscribed to the within instrument and acknowledged that ____________________ executed the same for the purposes therein contained.
@line In witness whereof I hereunto set my hand and official seal.
@line ________________________________________
@line ________________________________________
@line Title of officer
@line Printed name: ____________________________
@line (Seal)
@line My commission expires: ____________________

[[elif block_state=TENNESSEE]]

@sub Notary Acknowledgment

// Tennessee form, T.C.A. § 66-22-107 (natural person); § 66-22-114
@line State of Tennessee )
@line County of ____________________________ )
@line On this ______ day of __________________, 20____, before me personally appeared {{block_signers}}, to me known to be the person (or persons) described in and who executed the foregoing instrument, and acknowledged that such person (or persons) executed the same as such person's (or persons') free act and deed.
@line ________________________________________
@line Notary Public
@line My commission expires: ____________________
@line (Seal)

[[elif block_state=TEXAS]]

@sub Notary Acknowledgment

// Texas short form, Civ. Prac. & Rem. Code § 121.008(b)(1) (individual)
@line State of Texas
@line County of ____________________________
@line This instrument was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line Notary Public, State of Texas
@line Notary's printed name: ____________________________
@line My commission expires: ____________________
@line (Seal)

[[elif block_state=UTAH]]

@sub Notary Acknowledgment

// Utah form, Utah Code § 46-1-6.5(3) (acknowledgment)
@line State of Utah
@line §
@line County of ____________________________
@line On this ______ day of ____________________, in the year ________, before me, ____________________________, a notary public, personally appeared {{block_signers}}, proved on the basis of satisfactory evidence to be the person(s) whose name(s) (is/are) subscribed to in this document, and acknowledged (he/she/they) executed the same.
@line ( Notary's Official Seal) ________________________________________
@line Notary Signature

[[elif block_state=VERMONT]]

@sub Notary Acknowledgment

// Vermont short form, 26 V.S.A. § 5368(1) (individual capacity); § 5367
@line State of Vermont
@line County of ____________________________
@line This record was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line Signature of notary public
@line Stamp [____________________]
@line Title of office
@line [My commission expires: ____________________]
@line Printed name and commission number (if no stamp is affixed): ____________________________

[[elif block_state=VIRGINIA]]

@sub Notary Acknowledgment

// Virginia short form, Va. Code § 55.1-621(1); § 47.1-16 (registration number per Notary Handbook)
@line State of Virginia
@line County or city of ____________________________
@line The foregoing instrument was acknowledged before me this ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line (Signature of Person Taking Acknowledgment)
@line ________________________________________
@line (Title or Rank)
@line ________________________________________
@line (Serial Number, if any)
@line Notary registration number: ____________________
@line My commission expires: ____________________
@line (Seal)

[[elif block_state=WEST_VIRGINIA]]

@sub Notary Acknowledgment

// West Virginia short form, W. Va. Code § 39-4-16(1) (individual capacity); § 39-4-15
@line State of West Virginia
@line County of ____________________________
@line This record was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line Signature of notarial officer
@line Stamp
@line Title of office ____________________________
@line My commission expires: ____________________

[[elif block_state=WISCONSIN]]

@sub Notary Acknowledgment

// Wisconsin short form, Wis. Stat. § 140.16(1) (individual capacity); § 140.15
@line State of Wisconsin
@line County of ____________________________
@line This record was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line (Signature of notarial officer)
@line ________________________________________
@line (Title of office)
@line [My commission expires: ____________________]

[[elif block_state=WYOMING]]

@sub Notary Acknowledgment

// Wyoming short form, W.S. 32-3-115(a)(i) (individual capacity); § 32-3-114
@line State of Wyoming
@line County of ____________________________
@line This record was acknowledged before me on ____________________ (date) by {{block_signers}}.
@line ________________________________________
@line (Stamp) (Signature of notarial officer)
@line ________________________________________
@line Title (and Rank)
@line [My commission expires: ____________________]

[[else]]

@sub Notary Acknowledgment

@line State (or country) of ____________________________
@line County of ____________________________
@line Signed before the notary by {{block_signers}}.
@line Notary: attach the acknowledgment certificate used where this is signed, naming each person above, and staple it to this document.

[[end]]
`,

// Witnesses, by the child's home state. {{wit_parent}} is "Each parent", or one parent's name when the parents sign apart.
witnesses: String.raw`
@sub Witnesses

[[if home_state=MASSACHUSETTS]]
// G.L. c. 190B, section 5-103: two witnesses, 18 or older, neither the agent
Each of us is at least 18 and is not the temporary agent named in this document. {{wit_parent}} signed this document, or directed another person to sign it, in our presence, and we sign as witnesses.
[[elif home_state=MARYLAND]]
{{wit_parent}} signed this Power of Attorney in our presence. Each of us is an adult and signed as a witness in the presence of the parent and of each other.
[[elif home_state=NEW_YORK]]
By signing as a witness, I acknowledge that {{wit_parent_mid}} signed the Power of Attorney in my presence and in the presence of the other witness, or that the parent acknowledged to me that the parent's signature was affixed by him or her or at his or her direction. I also acknowledge that {{wit_parent_mid}} has stated that this Power of Attorney reflects his or her wishes and that he or she has signed it voluntarily. I am not named herein as the caregiver or backup caregiver.
[[elif home_state=SOUTH_CAROLINA]]
{{wit_parent}} signed or acknowledged this Power of Attorney in my presence, and I sign as a witness.
[[end]]

@line Witness 1 signature: ____________________________________
@line Printed name: ____________________________________
[[if wit_address]]@line Address: ____________________________________[[end]]
@line Date: ______________________

@line Witness 2 signature: ____________________________________
@line Printed name: ____________________________________
[[if wit_address]]@line Address: ____________________________________[[end]]
@line Date: ______________________
`
};
