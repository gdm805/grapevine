window.TODD_TEMPLATE = String.raw`
// ==========================================================================
//  TOVAKIN  |  TRANSFER ON DEATH DEED (TEXAS)   (14 Dec 2026, Greg)
//  Texas Estates Code chapter 114. Texas has NO statutory form: the old optional form (114.151) was
//  repealed in 2019 (S.B. 874), which told the Supreme Court of Texas to promulgate one; none has been
//  issued. So this deed is drafted to the statute's requirements:
//    114.055  contains the elements and formalities of a recordable deed, says the transfer happens at
//             the owner's death, and is recorded before death in the county where the property is
//    114.056  no notice, delivery, acceptance or consideration needed
//    114.057  revocation (a will can't revoke it; joint owners; divorce)
//    114.103  120-hour survival; lapse; concurrent interests; no covenant of warranty
//    114.104  beneficiary takes subject to liens and encumbrances
//  Recording: Prop. Code 11.008 confidentiality notice at the top of page 1 (12-point bold or capitals);
//  a heading naming the instrument and a printed name under each signature (Local Gov't Code 191.007);
//  each grantee's mailing address (Prop. Code 11.003). Acknowledgment: Civ. Prac. & Rem. Code 121.008
//  short form (individual). Only Texas is offered (js/will.js TODD_STATES).
// ==========================================================================
@set draft_watermark = yes
@set draft_label = Preview - Not for Signing

**NOTICE OF CONFIDENTIALITY RIGHTS: IF YOU ARE A NATURAL PERSON, YOU MAY REMOVE OR STRIKE ANY OR ALL OF THE FOLLOWING INFORMATION FROM ANY INSTRUMENT THAT TRANSFERS AN INTEREST IN REAL PROPERTY BEFORE IT IS FILED FOR RECORD IN THE PUBLIC RECORDS: YOUR SOCIAL SECURITY NUMBER OR YOUR DRIVER’S LICENSE NUMBER.**

@center **TRANSFER ON DEATH DEED**

@sub Owner

[[if two_owners]]
{{owner1}}, whose mailing address is {{owner1_address}}, and {{owner2}}, whose mailing address is {{owner2_address}}[[if married]], who are married to each other[[end]] (each an "Owner" and together the "Owners").
[[else]]
{{owner1}}, whose mailing address is {{owner1_address}} (the "Owner").
[[end]]

@sub Property

The real property in {{prop_county}} County, Texas, described as follows:

[[each legal_paras]]
@item {{legal_para}}
[[end]]

[[if has_street]]
Commonly known as {{street}}. If this address and the legal description above differ, the legal description controls.
[[end]]

[[if has_prior_ref]]
This is the same property described in the instrument recorded as {{prior_ref}} in the Official Public Records of {{prop_county}} County, Texas.
[[end]]

The property includes all improvements on it and all rights and appurtenances belonging to it (the "Property").

@sub Transfer at death

[[if two_owners]]
Each Owner transfers all of that Owner's interest in the Property, effective at that Owner's death, as follows.

[[if spouse_first]]
(a) At the death of the first Owner to die, that Owner's interest in the Property passes to the other Owner, if the other Owner survives the first Owner by 120 hours. If the other Owner does not survive the first Owner by 120 hours, that interest passes under paragraph (b) as if it were the other Owner's interest.

(b) At the death of the surviving Owner, all of that Owner's interest in the Property, including any interest received from the other Owner, passes to the Primary [[if single_ben]]Beneficiary[[else]]Beneficiaries[[end]] named below.
[[else]]
At each Owner's death, all of that Owner's interest in the Property passes to the Primary [[if single_ben]]Beneficiary[[else]]Beneficiaries[[end]] named below.
[[end]]
[[else]]
The Owner transfers all of the Owner's interest in the Property, effective at the Owner's death, to the Primary [[if single_ben]]Beneficiary[[else]]Beneficiaries[[end]] named below.
[[end]]

This transfer occurs at the death of the Owner whose interest is transferred, and not before.

@sub Primary [[if single_ben]]Beneficiary[[else]]Beneficiaries[[end]]

[[each bens]]
- {{ben_line}}
[[end]]

[[if many_bens]]
[[if shares_equal]]
The Primary Beneficiaries take in equal shares, as tenants in common.
[[else]]
The Primary Beneficiaries take in the percentage shares stated above, as tenants in common.
[[end]]
[[end]]

@sub If a beneficiary does not survive

A beneficiary must survive the Owner whose interest is transferred by 120 hours to receive that interest under this deed.

[[if lapse=DESC]]
If a Primary Beneficiary does not survive by 120 hours, that beneficiary's share passes to that beneficiary's descendants who survive the Owner by 120 hours, per stirpes.[[if many_bens]] If that beneficiary leaves no such descendant, that share passes to the other Primary Beneficiaries who receive a share under this deed, in proportion to their shares.[[end]]
[[elif lapse=OTHERS]]
If a Primary Beneficiary does not survive by 120 hours, that beneficiary's share passes to the other Primary Beneficiaries who survive the Owner by 120 hours, in proportion to their shares.
[[end]]

[[if has_alts]]
If no Primary Beneficiary[[if lapse=DESC]] and no descendant of a Primary Beneficiary[[end]] survives the Owner by 120 hours, the interest passes to the following Alternate [[if single_alt]]Beneficiary[[else]]Beneficiaries, in equal shares as tenants in common[[end]]:

[[each alts]]
- {{alt_line}}
[[end]]
[[end]]

If no beneficiary named or described in this deed is entitled to an interest under this deed, the transfer of that interest lapses and the interest passes as Texas law provides.

@sub Other terms

(a) During the Owner's lifetime, this deed does not transfer any interest in the Property, and it does not affect the Owner's right to sell, mortgage, lease or otherwise deal with the Property. No beneficiary has any interest in the Property until the Owner's death.

(b) The Owner may revoke this deed, in whole or in part, by a later transfer on death deed or an instrument that expressly revokes this deed, signed and acknowledged by the Owner after this deed was acknowledged, and recorded before the Owner's death in the deed records of the county where this deed is recorded. A will cannot revoke or supersede this deed.[[if two_owners]] Each Owner may revoke this deed as to that Owner's own interest. If the Owners hold the Property as joint owners with right of survivorship, this deed is revoked only if all living Owners revoke it.[[end]]

(c) This deed revokes any transfer on death deed of the Property that [[if two_owners]]either Owner[[else]]the Owner[[end]] signed before this deed.

(d) This deed is effective without notice to, delivery to or acceptance by any beneficiary during the Owner's lifetime, and without consideration.

(e) Each beneficiary takes the Property subject to all conveyances, encumbrances, liens and other interests to which the Property is subject at the Owner's death.

(f) This deed transfers the Property without any covenant or warranty of title.

(g) This is a transfer on death deed under Chapter 114 of the Texas Estates Code.

@sub Signature

Signed on {{signing_date}}.

@sign {{owner1}}, Owner
[[if two_owners]]
@sign {{owner2}}, Owner
[[end]]

@sub Acknowledgment

@line State of Texas
@line County of {{notary_county}}
@line This instrument was acknowledged before me on {{notary_date}} by {{owners_text}}.
@line ________________________________________
@line Notary Public, State of Texas
@line Notary's printed name: ____________________________
@line My commission expires: ____________________
@line (Seal)

@sub After recording, return to

@line {{return_name}}
@line {{return_address}}
`;
