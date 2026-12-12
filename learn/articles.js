window.LEARN_ARTICLES = String.raw`
// ==========================================================================
//  GRAPEVINE  |  LEARN  (your articles)
//
//  To add an article, copy one of the blocks below, paste it at the bottom
//  (above the closing line), and change the words. Save and refresh the Learn page.
//
//  Each article also gets its own page (learn/<short-web-address>.html) so Google can
//  find it. After adding or changing an article, rebuild those pages by running
//      python3 tools/build_learn.py
//  from the site folder (Claude does this when committing). Run it again on the date a
//  scheduled article goes live, so the article joins the sitemap.
//
//  Each article looks like this:
//
//      === short-web-address-with-dashes
//      title: The headline
//      category: Wills
//      date: 2026-09-22
//      summary: One or two sentences for the article list.
//      image: learn-pets        (optional photo, a file name in images/photos without -800/-1600)
//      alt: A short description of the photo, for screen readers
//      ---
//      Your article text. Leave a blank line between paragraphs.
//
//  In the article text you can use:
//      ## A heading            - a bullet point           **bold**
//      [link words](https://example.com)      or a link to a page on this site, like [pricing](pricing.html)
//
//  Categories you use become the filter buttons automatically.
//  The newest date shows first. Do not type the backtick key anywhere in this file.
//  Note: these starter articles are general information written for your review and editing.
// ==========================================================================

=== what-is-a-will
title: What is a will?
category: Wills
date: 2026-09-22
summary: A will says who receives your property and who you would want to raise your children. Here is what it does, and what it doesn't.
image: learn-will
alt: A printed Last Will and Testament
---
A will is a legal document that says what happens to your property after you die. It also lets you name the person who will carry out your wishes, called your executor, and, if you have children under 18, the person you would want to raise them, called a guardian.

## What a will does

- Names who receives your property, such as your home, savings and belongings.
- Names an executor to pay your debts and handle the paperwork.
- Nominates a guardian for children under 18.
- Lets you leave specific gifts, like a piece of jewelry, to specific people.

## What a will does not do

A will does not control everything you own. Some property passes by its own rules, no matter what your will says. This usually includes retirement accounts and life insurance with a named beneficiary, property you own jointly with a right of survivorship, and anything you have placed in a trust.

## Without a will

If you die without a will, state law decides who receives your property, and a court decides who raises your children under 18. That result may differ from what you would have chosen.

## What makes a will valid

The rules vary by state, but a will generally needs to be written, signed by you, and signed by witnesses who watched you sign. A few states also involve a notary; in Louisiana, for example, the will is signed in front of a notary and two witnesses. You must be an adult of sound mind, acting of your own free will. A will that isn't signed as the law requires may not be honored.

A will usually goes through probate, which is the court process of settling an estate. For how a will and a living trust differ, read [our comparison of wills and living trusts](learn.html#will-vs-living-trust).

=== will-vs-living-trust
title: Will or living trust: how they differ
category: Trusts
date: 2026-09-21
summary: Both say who gets your property. They differ on probate, privacy, cost and what happens if you become unable to manage your own affairs.
image: learn-will-or-trust
alt: A couple talking together at their kitchen table
---
Both a will and a living trust let you decide who receives your property. They work differently, and some people have both.

## The short answer

Property that passes under a will generally goes through probate, a court process with filings, deadlines and fees, and the court file is generally open to the public. Property held in a funded living trust is generally administered by the trustee you chose without going to court. How long either takes, and what it costs, depends on the estate and on the state's law; some states have simpler procedures for small estates.

## The main differences

- **Probate.** Property in a will generally goes through probate, a court process that can take months and is usually public. Property held in a living trust generally passes without probate.
- **Privacy.** A will becomes part of the public record once it is filed with the court. A trust usually stays private.
- **If you become unable to manage your affairs.** A will only takes effect after you die. A living trust can name someone to manage trust property while you are still alive but unable to.
- **Cost and effort.** A will is typically simpler and less expensive to create. A trust takes more work, because you must transfer your property into it, such as retitling a house.

## Funding a trust

A trust only controls property that has actually been placed in it. A trust that is created but never funded may do little. A [pour-over will](learn.html#what-is-a-pour-over-will) works with a trust: it sends anything left outside the trust into it at death.

How these differences apply depends on your family, your property and your state's law. If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.

=== dying-without-a-will
title: What happens if you die without a will?
category: Wills
date: 2026-09-20
summary: Without a will, state law decides who inherits and a court decides who raises your children. Here's how that generally works.
image: learn-intestate
alt: Hands opening an old family photo album
---
When someone dies without a valid will, they are said to have died "intestate." The law of their state then decides what happens to their property.

## Who inherits

Each state has a formula for this, called the intestacy statute. In general, it favors close relatives in a set order, often starting with a spouse and children, then parents, siblings and more distant relatives. The details vary a great deal by state. For example, the share a spouse receives can depend on whether there are children, and whether the children are also the spouse's.

## Who is left out

State formulas generally do not include people the law doesn't consider family. That can mean:

- an unmarried partner
- a close friend
- a stepchild who was never legally adopted
- a charity you care about

## Who raises your children

If you have children under 18, and no other parent is able to care for them, a court decides who becomes their guardian. The court will try to act in the children's best interests, but it will not know your wishes unless you have written them down.

## Who handles the estate

A court will appoint someone, often called an administrator, to settle your affairs. They may be a person you would not have chosen, and they may need to post a bond, which adds cost.

## What a will changes

A will lets you choose who receives your property, name your executor, and nominate a guardian for your children. To see what a will involves, read [What is a will?](learn.html#what-is-a-will)

=== what-is-a-living-trust
title: What is a living trust?
category: Trusts
date: 2026-10-13
summary: A living trust holds your property while you are alive and passes it to the people you choose after you die, usually without going through probate court.
image: learn-trust-home
alt: A brick family home with a front lawn
---
A living trust is a legal arrangement you set up during your lifetime. You move property such as your home and accounts into the trust, and the trust's written instructions say who manages it and who receives it. This article is about a revocable living trust, which you can change or cancel at any time while you have capacity.

## Who does what

- **You are the trustmaker.** You create the trust and decide its terms. Some states use the words settlor or grantor.
- **You are usually the first trustee.** You keep managing your own property just as before.
- **A successor trustee takes over** if you die or can no longer manage your affairs. This is the person you name in the trust.
- **Beneficiaries receive the property** under the trust's instructions, now or later.

Married couples can make one joint trust together, or each spouse can have a separate trust.

## What it can do

- **It can avoid probate.** Property that is in the trust when you die passes under the trust's terms, generally without a court case. That can save time and expense, especially if you own real estate in more than one state.
- **It stays private.** A will usually becomes a public court record once it goes through probate. A trust generally does not.
- **It plans for incapacity.** If you become unable to manage your affairs, your successor trustee can step in without a court-appointed guardian or conservator for the trust property.
- **It can hold property for later.** A trust can keep an inheritance for a young adult until a set age, instead of handing it over all at once.

## What it does not do

A trust only controls property that has actually been placed in it. Property is added by retitling it in the name of the trust, or by naming the trust as beneficiary where that is allowed. Anything left outside the trust may still go through probate. A pour-over will sends that property to the trust, generally after probate.

A revocable living trust generally does not reduce income taxes or shield property from your own creditors while you are alive.

## Getting started

You can [write your living trust](trust.html) here, or a [joint trust](trust-joint.html) with your spouse. To compare it with a will, read [Will or living trust: how they differ](learn.html#will-vs-living-trust)

=== what-is-a-pour-over-will
title: What is a pour-over will?
category: Wills
date: 2026-09-23
summary: A pour-over will is the safety net for your living trust. It sends anything you forgot to put in the trust into it after you die.
image: learn-pour-over
alt: Water being poured into a pottery pitcher
---
A pour-over will is a will that works together with a living trust. Instead of leaving your property to individual people, it leaves whatever is not already in your trust to your trust, so it "pours over" into it. From there, your trust's instructions decide who receives it.

## Why it exists

A trust only controls the property that has actually been placed in it. Over a lifetime, it is easy for something to be left out: a new bank account, a car, an inheritance, or a house you meant to retitle. A pour-over will catches those assets and sends them to the same place as everything else.

## What a pour-over will does

- Leaves your remaining property to your trust.
- Names a personal representative, sometimes called an executor, to handle anything that has to go through court.
- Lets you nominate a guardian for children under 18. A trust cannot do this, so it belongs in a will.
- Says what happens if your trust can't receive the property for some reason.

## What it does not do

A pour-over will does not avoid probate for the property that passes under it. Property that passes under a will generally goes through probate first, and only then moves to the trust. Property retitled into the trust during your lifetime does not pass under the pour-over will. Some states have simpler court procedures for small estates.

## The will and the trust together

Your pour-over will refers to your trust by name and date. If the trust's name or date changes, or a new trust replaces it, the will's description of the trust no longer matches.

If you already have a living trust, you can [write your pour-over will](pour-over.html) here. To compare a will with a living trust, read [Will or living trust: how they differ](learn.html#will-vs-living-trust)

=== choosing-an-executor
title: What does an executor do?
category: Wills
date: 2026-09-19
summary: Your executor carries out your will. Here is what the job involves.
image: learn-executor
alt: A family playing soccer together in a sunny park
---
Your executor is the person you name in your will to handle your estate after you die.

## What an executor does

- Finds your will and files it with the court.
- Collects and protects your property.
- Pays your debts, final expenses and any taxes.
- Gives your property to the people named in your will.
- Keeps records and reports to the court, if required.

## Who can serve

An executor must generally be an adult who is legally able to serve. They do not need to be a lawyer or a financial expert, and they can hire professionals to help. Some states limit who can serve from out of state. Florida, for example, allows a nonresident executor only if they are a close relative, and other states may require an out-of-state executor to post a bond or name a local agent.

An executor can be a family member, a friend, or a professional such as a bank or trust company.

## Backups

A will can name a backup executor. If no executor named in the will can serve, a court appoints someone.

## Pay and the bond

Being an executor takes time, and a person named as executor can decline to serve. Executors are generally entitled to reasonable pay and to be reimbursed for their expenses.

Your will can also say whether your executor must post a bond, which is a kind of insurance policy. Where the law allows, a will can waive the bond.

=== choosing-a-guardian
title: Naming a guardian for your children
category: Children
date: 2026-09-18
summary: A guardian would raise your children if you couldn't. Here is how a nomination works.
image: learn-guardian
alt: A mother and her young daughter laughing together on a couch
---
If you have children under 18, a will is where you nominate a guardian for them. A guardian is the person you nominate to care for your children if you die and there is no other parent who can.

## A court has the final say

A court decides who becomes guardian, and it will act in your children's best interests. A nomination in your will carries real weight, and judges generally follow it unless there is a good reason not to. Without a nomination, the court has to choose without knowing what you wanted.

## Practical points

- **Backups.** A will can nominate a backup guardian.
- **Guardian of the person, and money.** A guardian cares for your child. Money left to a child is often managed separately; a will or trust can name who manages it and until what age.
- **Willingness.** A person nominated as guardian can decline the role.

If you and another parent are both alive, the surviving parent will usually keep custody. A guardian nomination matters most if neither parent can care for your children.

=== power-of-attorney-and-health-care-directive
title: Power of attorney and health care directive: what's the difference?
category: Incapacity
date: 2026-09-17
summary: One handles your money and paperwork. The other handles your medical decisions. Both matter if you couldn't speak for yourself.
image: learn-poa
alt: Two people holding hands
---
A will only takes effect after you die. Two other documents help if you become unable to make decisions while you are alive: a power of attorney and a health care directive.

## Durable power of attorney

A power of attorney lets you name someone, called your agent, to handle your financial and legal affairs. This might include paying bills, managing accounts, filing taxes or dealing with property. A "durable" power of attorney stays in effect if you become incapacitated, which is when it is most needed. It ends when you die, at which point your executor takes over.

## Health care directive

A health care directive covers medical decisions. It usually has two parts:

- **A health care agent.** This is the person you name to make medical decisions for you if you can't.
- **Your treatment wishes.** This is sometimes called a living will. It records your preferences about things like life support and pain relief.

## HIPAA authorization

Privacy law limits who can see your medical records. A HIPAA authorization names the people allowed to receive your health information, so your agent and family can talk to your doctors.

## Without these documents

Without these documents, your family may have to ask a court to appoint a guardian or conservator to make decisions for you. That process can be slow, expensive and public.

## Agents and backups

The agent under each document can be the same person or different people, and each document can name backups.

Requirements for these documents, including how they are signed, differ by state.

You can [write your durable power of attorney](dpoa.html) here.

=== what-is-probate
title: What is probate, and why do people try to avoid it?
category: Trusts
date: 2026-10-26
summary: Probate is the court process for settling an estate. Here is what it involves, why it can be slow and public, and the usual ways around it.
---
Probate is the court-supervised process of settling someone's estate after they die. The court confirms the will is valid (or applies state law if there is no will), appoints the person who will handle the estate, and oversees paying debts and passing property to the people who receive it.

## What happens in probate

- **The will is filed with the court.** If there is no will, state law decides who inherits.
- **A personal representative is appointed.** This is the executor named in the will, or someone the court chooses.
- **Creditors are notified.** Debts and final bills are paid from the estate.
- **Property is distributed.** What is left goes to the people named in the will, or to relatives under state law.

## Why people try to avoid it

- **Time.** Probate often takes months, and sometimes more than a year.
- **Cost.** Court fees, and often attorney and appraisal fees, are paid from the estate.
- **Privacy.** Probate files are generally public records, so anyone can read the will and see what was left to whom.
- **More than one state.** Real estate in another state can require a separate probate there.

## Common ways around probate

- **A living trust.** Property held in the trust passes to your beneficiaries without probate. See [what a living trust is](learn.html#what-is-a-living-trust).
- **Beneficiary designations.** Life insurance, retirement accounts and many bank accounts pass directly to the person you name on the account.
- **Joint ownership.** Property owned jointly with a right of survivorship usually passes to the surviving owner.
- **Small-estate procedures.** Many states offer a simpler process when an estate is below a set amount.

Probate isn't always bad. For a simple estate it can be straightforward, and the court's supervision can help settle disputes. How much it costs, and how long it takes, depends a great deal on your state.

You can compare your options on our [Documents & Pricing](pricing.html) page.

=== how-to-fund-a-living-trust
title: How to fund a living trust (and why it matters)
category: Trusts
date: 2026-11-02
summary: A living trust only controls what's actually in it. Here is what "funding" means and how different kinds of property are moved in.
image: learn-keys
alt: A hand holding house keys at a front door
---
Signing a living trust is only the first step. A trust can only manage and pass on the property that is actually in it. Moving your property into the trust is called "funding" it, and a trust that is never funded may not avoid probate at all.

## Why funding matters

If you die with property still in your own name, that property may have to go through probate, even though you have a trust. A pour-over will catches it and sends it to the trust, but usually only after probate. See [what a pour-over will is](learn.html#what-is-a-pour-over-will).

## How different property is moved

- **Your home and other real estate.** A new deed transfers the property from you to yourself as trustee. The deed is then recorded with the county.
- **Bank and investment accounts.** Your bank or brokerage retitles the account in the trust's name, or opens a new account for the trust. Each institution has its own forms.
- **Personal belongings.** Furniture, jewelry, art and similar items are usually moved by a written assignment of personal property to the trust.
- **Vehicles.** Some people retitle vehicles; others leave them out, since many states have simpler ways to transfer a vehicle.
- **Retirement accounts.** IRAs and 401(k)s are usually not retitled to a trust. Instead, you name beneficiaries on the account. Changing the owner of a retirement account can have tax consequences.
- **Life insurance.** You can name the trust, or individual people, as beneficiary.

## Schedule A

A Schedule A lists the property you intend to hold in your trust. It helps your successor trustee find everything, but listing an item on it doesn't replace a deed or an account change where one is needed.

## Property acquired later

Property acquired later, such as a new home or account, is in the trust only if it is titled in the trust's name or otherwise transferred to it.

You can prepare a [General Assignment of Personal Property](assignment.html) and a [Schedule A](schedulea.html) here.

=== what-a-power-of-attorney-lets-someone-do
title: What does a power of attorney let someone do?
category: Incapacity
date: 2026-11-09
summary: A durable power of attorney lets someone you trust handle your money and paperwork. Here is what that can include, and its limits.
---
A durable power of attorney lets you name someone, called your agent, to handle your financial and legal affairs. "Durable" means it keeps working if you become unable to make decisions yourself, which is when it is usually needed most.

## What an agent can usually do

Depending on the powers you give, your agent may be able to:

- pay your bills and manage your bank accounts;
- deal with your investments and retirement accounts;
- file your tax returns and deal with tax agencies;
- buy, sell, or manage real estate;
- handle insurance and government benefits; and
- deal with your mail, contracts and other paperwork.

## What an agent can't do

- **Act against your interests.** An agent must act in your best interest, keep your money separate from their own, and keep records.
- **Act after you die.** A power of attorney ends at death. After that, your will or trust controls.
- **Make medical decisions.** Those are covered by a health care directive. See [the difference between the two](learn.html#power-of-attorney-and-health-care-directive).
- **Some acts need express permission.** In many states, an agent can only make gifts, change beneficiaries or change your estate plan if the document specifically allows it.

## When it starts

Some powers of attorney work as soon as they are signed. Others start only if you become incapacitated, which usually needs to be confirmed, for example by a doctor.

## Agents and backups

A power of attorney can name a backup agent. Some name two agents to serve together; when agents must act together, each decision needs both of them.

You can [write your durable power of attorney](dpoa.html) here.

=== what-is-a-hipaa-authorization
title: What is a HIPAA authorization?
category: Incapacity
date: 2026-11-16
summary: Privacy law keeps your medical information private, even from family. A HIPAA authorization lets the people you choose talk to your doctors.
image: learn-doctor
alt: A doctor talking with a patient in a medical office
---
A federal privacy law, known as HIPAA, keeps your medical records private. That privacy also applies to family: without an authorization, your family may not be able to get answers from your doctors or hospital.

## What it does

A HIPAA authorization is a short document that names the people your doctors, hospitals and health insurers may share your medical information with. It lets those people:

- talk with your doctors and nurses;
- get copies of your medical records; and
- deal with insurers and billing offices about your care.

## How it differs from a health care directive

A health care directive names who makes medical decisions for you and records your wishes. A HIPAA authorization is narrower: it only lets people receive information. The two are separate documents, and they can name the same people.

## Who can be named

An authorization can name your health care agent, family members, or anyone else. Receiving information under it does not give anyone decision-making power.

## How long it lasts

A HIPAA authorization must state when it ends: a specific date, a specific event, or a period such as your lifetime. You can usually cancel it at any time in writing.

You can [write your HIPAA authorization](hipaa.html) here.

=== leaving-money-to-children
title: Leaving money to children under 18
category: Children
date: 2026-11-23
summary: Children can't manage an inheritance on their own. Here are the usual ways to leave money to a minor, and what happens if you don't plan for it.
---
Children under 18 generally can't own or manage significant property in their own name. If you leave money directly to a minor and don't plan for who manages it, a court may need to appoint someone to do so, which can be slow and expensive.

## Common ways to leave money to a child

- **A trust.** A trust holds the money for the child and a trustee manages it, using it for things like education and health. You choose the age at which the child receives what's left, such as 25 or 30.
- **A custodian.** Most states have a law, often called the Uniform Transfers to Minors Act, that lets you name a custodian to manage money for a child until a set age, usually 18 or 21.
- **A person to manage it.** Your will can name someone to manage any property your child receives, so a court doesn't have to choose.

## The guardian and the money manager

The person who raises your children (the guardian) and the person who manages their money don't have to be the same. See [naming a guardian](learn.html#choosing-a-guardian).

## Beneficiary forms

Life insurance and retirement accounts pass to whoever is named on the account. Naming a minor child directly can cause the same court problems. Many accounts allow a trust or a custodian to be named instead.

You can [write your will](will.html) or [your living trust](trust.html) here.

=== planning-for-your-pets
title: Planning for your pets
category: Pets
date: 2026-11-22
summary: Pets can't inherit, but you can name who will care for them and leave money for their care. Here's how.
image: learn-pets
alt: A woman hugging her dog outdoors
---
Under the law, pets are property, so they can't inherit money themselves. A will can name a person to take them, and can leave that person money.

## Name a caretaker

Your will can leave your pets to a specific person, and can name a backup if that person can't take them.

## Leave money for their care

A will can leave money to the person who takes your pets with a request that it be used for their care. A request like this is not legally binding; the caretaker owns the money outright. Many states also allow a **pet trust**, which holds money for an animal's care and names someone to see that it is spent that way.

You can name a caretaker for your pets when you [write your will](will.html), or prepare a [Companion Animal Trust](petrust.html) here.

=== update-your-will-or-trust
title: Life events and your will or trust
category: Wills
date: 2026-12-07
summary: Estate plans can go out of date. Here are life events that can affect yours.
---
A will or trust reflects your life at the moment you sign it. As your family, property and address change, your documents can fall out of step with what you want.

## Events that can affect your documents

- **Marriage, divorce or a new partner.** In many states, divorce automatically revokes gifts to a former spouse, but not always, and not on every account.
- **A birth, adoption or death in the family.**
- **Your children grow up.** A guardian nomination no longer applies once a child turns 18.
- **Someone you named can no longer serve,** such as an executor, trustee, guardian or agent.
- **You move to another state.** Your documents are generally still valid, but the new state's rules may differ.
- **You buy or sell significant property,** such as a home or business.
- **Your wishes change.**

## Beneficiary forms

Life insurance, retirement accounts and many bank accounts pass to the people named on the account, not under your will.

## How to make changes

Small changes can sometimes be made with an amendment (to a trust) or a codicil (to a will). A new document can also replace the old one entirely. Handwritten changes on a signed will can create confusion or even invalidate it.

=== after-you-sign-your-documents
title: Your documents after signing
category: Wills
date: 2026-12-14
summary: Where signed documents are often kept, who uses copies, and how a trust is funded.
---
Signed documents only help if the people named in them can find and use them.

## Where originals are kept

Originals are often kept in a fireproof home safe or file. A bank safe-deposit box can be hard for family to open after a death. Some courts and law offices accept wills for safekeeping.

## Who knows where they are

An executor, successor trustee or agent can act only if they can find the documents.

## How copies are used

- **Health care documents.** Health care agents and doctors often keep copies.
- **Power of attorney.** Banks may ask to see it, sometimes ahead of time.
- **Trust documents.** A successor trustee may need a copy, or a certification of trust, to show their authority.

## Funding a trust

A living trust controls only the property moved into it. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Beneficiary forms

Life insurance, retirement accounts and other accounts pass to the people named on them, not under your will or trust.

## A list of important contacts

A list of accounts, advisors and key contacts can save a family a great deal of searching. You can make one with [Important Contacts](contacts.html).

=== community-property-states
title: Community property states: what it means for your will or trust
category: Wills
date: 2026-11-03
summary: Nine states treat most property a married couple acquires as owned equally by both. Several others let couples opt in. Here is what community property is, where it applies, and how each state handles property passing to the surviving spouse.
---
In most states, property belongs to whichever spouse owns it, often shown by whose name is on the title. A few states follow a different system called community property.

## What community property is

In a community property state, property that spouses acquire during the marriage is generally owned equally by both, no matter whose name is on it or who earned it. Property owned before the marriage, and property received by one spouse as a gift or inheritance, is generally that spouse's separate property. Each state has its own rules for what counts as which.

Because each spouse generally owns half of the community property, a will can generally leave only the will-maker's own half of it, along with that spouse's separate property.

## The community property states

Under IRS Publication 555, nine states are community property states:

- Arizona
- California
- Idaho
- Louisiana
- Nevada
- New Mexico
- Texas
- Washington
- Wisconsin (where it is called "marital property")

The law of the state where a couple lives generally decides whether they have community property.

## States where couples can opt in

Several other states let married couples choose community property treatment, usually by placing property in a special trust that meets that state's law. These include Alaska, Tennessee, South Dakota, Kentucky, Florida and, since July 1, 2026, Kansas. The requirements differ from state to state.

## Passing community property to the surviving spouse

Each community property state has its own ways for property to pass to the surviving spouse when the first spouse dies. They are not the same, and a tool that works in one state may not exist in another. For example:

- **Washington** lets spouses and registered domestic partners sign a community property agreement (RCW 26.16.120) that can pass community property to the survivor. See [Washington community property agreements](learn.html#washington-community-property-agreements).
- **Arizona, California, Idaho and Nevada** let spouses hold property as "community property with right of survivorship," a form of ownership written into a deed or other document (Arizona: A.R.S. 33-431; California: Civil Code 682.1; Idaho: Idaho Code 15-6-401 and following; Nevada: NRS 111.064).
- **Texas** lets spouses sign a written community property survivorship agreement (Texas Estates Code, chapter 112).
- **Wisconsin** lets spouses sign a marital property agreement (Wis. Stat. 766.58), which can say how property passes at death.
- **Louisiana and New Mexico** have their own rules. Louisiana's property and inheritance law comes from the civil law tradition and differs from every other state's.

Each of these has its own requirements, such as exact wording, signatures, witnesses or recording, and each can be changed or ended in its own way.

## How it relates to a will or trust

- **A will** generally controls only the will-maker's half of the community property and that spouse's separate property.
- **Property that passes another way,** such as under a survivorship form of ownership or agreement, generally does not pass under the will.
- **A living trust** controls the property placed in it. A couple's joint trust often keeps track of which trust property is community property and which is separate.

## Taxes

Federal tax law treats community property differently from other property when a spouse dies, including how its tax basis is figured. Whether that applies to particular property depends on how it is owned. A tax professional can explain how it applies to you.

Community property rules vary by state and change over time. Tovakin does not prepare community property agreements or deeds. If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.

=== washington-community-property-agreements
title: Washington community property agreements
category: Wills
date: 2026-10-27
summary: Washington lets spouses and registered domestic partners sign an agreement about their community property, including what happens to it when one of them dies. Here is what the law provides.
---
Washington is a community property state. In general, property that spouses or registered domestic partners acquire during the marriage or partnership is community property, and property owned before it, or received by gift or inheritance, is separate property.

## What the agreement is

Washington law (RCW 26.16.120) lets spouses and registered domestic partners make an agreement concerning "the status or disposition of the whole or any portion of the community property," whether owned now or acquired later, which can take effect when either of them dies. These are commonly called community property agreements.

## How it is made

Under RCW 26.16.120, the agreement is a written instrument signed by both spouses or partners and witnessed, acknowledged and certified in the same way as a deed to real estate. Any later change must be made the same way.

## What it can do

- **Say what is community property.** An agreement can address the status of some or all of a couple's community property, now and in the future.
- **Pass property at death.** An agreement can provide that, when the first spouse or partner dies, the community property passes to the survivor.
- **Creditors.** Under the statute, the agreement does not reduce the rights of creditors.

## How it relates to a will or trust

A community property agreement and a will are separate documents. Property that passes under the agreement does not pass under the will of the first spouse or partner to die. If the couple also has a living trust, property held in the trust passes under the trust's terms.

## Changing or ending it

A change to the agreement must be made with the same formalities as the original. The statute also preserves a court's power to set an agreement aside for fraud or other recognized grounds.

Tovakin does not prepare community property agreements. If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.

=== why-a-living-trust
title: Living trust or will: six differences to know
category: Trusts
date: 2026-10-25
summary: Both say who receives your property. They differ on probate, privacy, incapacity, how an inheritance is paid out, and cost. Here are the facts, side by side.
---
A will and a revocable living trust both say who receives your property. They work differently in several ways. Here are six differences, a side-by-side comparison, and what each one does not do.

## 1. Probate

A will does not avoid probate. Probate is the court process for settling a person's estate after death. Depending on the state and the estate, it can involve court filings, attorney fees, administrative costs and time before beneficiaries receive their inheritance.

Assets held in a properly funded living trust generally pass to beneficiaries without probate.

**What this means:** with a funded trust, those assets can usually be distributed without court proceedings. Assets that pass under a will generally go through probate first.

## 2. Privacy

When a will goes through probate, information about the estate can become part of the public record. A living trust generally does not go through the same public court process.

**What this means:** the terms of a trust and the assets in it generally stay out of public court records.

## 3. Incapacity

A will takes effect only at death. It gives no one authority to manage your assets during your lifetime.

A living trust names a successor trustee who can manage the trust's assets if you become unable to manage them yourself, according to the trust's terms.

**What this means:** with a trust, someone you chose can manage trust assets without a court appointment. With only a will, a court process may be needed to give someone that authority (a durable power of attorney can also cover many financial matters).

## 4. How an inheritance is paid out

With a simple will, beneficiaries usually receive their inheritance outright once the estate is settled. A living trust can set conditions and timing. For example, it can say that:

- Children receive one-third of their inheritance at age 25, another third at 30, and the rest at 35.
- Money stays available for a child's education, health and general welfare.
- A beneficiary receives distributions under a trustee's supervision.
- Assets are held for a surviving spouse for life, with the remainder passing to children.

A will can also create trusts like these (called testamentary trusts), but those generally come into being through probate.

**What this means:** both can control timing; a living trust does it without probate.

## 5. After death

When someone dies with only a will, the family may need to go through probate before certain assets can be distributed.

With a properly funded living trust, the successor trustee generally has authority to handle the trust's assets without first being appointed by a probate court.

**What this means:** the steps the family takes after a death differ depending on which document holds the assets.

## 6. Control during your lifetime

Putting assets in a revocable living trust does not mean giving up control. With a typical revocable trust, you can be your own trustee and can generally:

- Buy and sell trust property.
- Manage your investments.
- Add or remove assets.
- Change your beneficiaries.
- Amend the trust.
- Revoke the trust entirely.

A will can also be changed or replaced at any time while you are legally competent.

## Side by side

| Feature | Last will and testament | Revocable living trust |
|---|---|---|
| Avoids probate | ❌ Generally no | ✅ Yes, for properly funded trust assets |
| Privacy | ❌ Probate records are generally public | ✅ Generally stays private |
| Takes effect | At death | During your lifetime |
| Covers incapacity | ❌ No | ✅ A successor trustee can manage trust assets |
| Controls who receives what | ✅ Yes, through estate administration | ✅ Yes, with more options |
| Inheritance in stages | ⚠️ Needs added trust provisions | ✅ Can be built into the trust |
| Court involvement | ❌ Probate may be required | ✅ Can greatly reduce court involvement |
| Property in more than one state | ⚠️ May require probate in each state | ✅ Can avoid multiple probate proceedings |
| Can be changed during your life | ✅ Yes, while you are legally competent | ✅ Yes, while you are legally competent |
| Names guardians for minor children | ✅ Yes, subject to court approval | ❌ Needs a will or other authorized nomination |
| Initial cost | Generally lower | Generally higher |
| After death | May involve probate costs | May reduce probate costs and delays |

## Cost, and what a trust does not do

A will usually costs less to prepare. A living trust usually costs more up front, and it may reduce probate-related costs and delays later.

A revocable living trust does not by itself reduce estate taxes, protect assets from your own creditors, or eliminate every expense. It also has to be funded: assets left outside the trust may still need probate unless they pass some other legal way, such as a beneficiary designation. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## A trust usually comes with a will

A living trust plan usually also includes a [pour-over will](learn.html#what-is-a-pour-over-will). It moves anything left outside the trust into the trust after death, and it is where parents name guardians for minor children. Assets that pass through a pour-over will may still go through probate.

## Summary

A will says who receives your property and can name guardians for children. A funded revocable living trust can also avoid probate for trust assets, keep them out of public court records, provide for management during incapacity, and set the timing of distributions. Which fits a particular person depends on their circumstances. If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.

=== beneficiary-designations
title: Beneficiary designations: accounts that pass outside your will
category: Wills
date: 2026-11-27
summary: Life insurance, retirement accounts and some bank accounts go to the people named on the account's own form, not to the people named in a will or trust.
---
Some property doesn't follow your will at all. Life insurance, retirement accounts and certain bank and investment accounts pass to whoever is named on the account's beneficiary form. This is called a beneficiary designation, and it generally controls even if your will or trust says something different.

## Property that usually passes this way

- **Life insurance.** The policy pays the beneficiaries named with the insurance company.
- **Retirement accounts.** IRAs, 401(k)s, 403(b)s and similar plans pass to the beneficiaries named with the plan or account custodian.
- **Payable-on-death (POD) bank accounts.** A bank account with a POD beneficiary passes to that person at death.
- **Transfer-on-death (TOD) accounts.** Brokerage accounts can name a TOD beneficiary in the same way.
- **Transfer-on-death deeds and vehicle titles.** Some states allow a home or a vehicle to name a beneficiary. Whether this is available depends on the state.

## Why it matters

Because these accounts skip the will, property can end up somewhere the will didn't intend. If a form still names a former spouse, a person who has died, or no one at all, the result can differ from what the rest of the plan says.

- **No beneficiary, or none still living.** The account usually goes to your estate under the account's rules. It may then pass under your will and may have to go through probate. See [what probate is](learn.html#what-is-probate).
- **A former spouse.** In many states a divorce automatically cancels a former spouse's designation, but not in every state, and the rule may not apply to some employer retirement plans.
- **A minor child.** An account left directly to a child under 18 may need a court-appointed manager. See [leaving money to children](learn.html#leaving-money-to-children).

## Primary and contingent beneficiaries

Most forms ask for a primary beneficiary, who receives the account first, and a contingent beneficiary, who receives it if no primary beneficiary is living. Many forms also let you divide an account in percentages among several people.

## Beneficiary designations and a living trust

A living trust can be named as the beneficiary of a life insurance policy or an account. Retirement accounts are usually not retitled to a trust, because changing the owner of a retirement account can have tax consequences; naming beneficiaries is the usual approach instead. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Spouses and retirement plans

For many employer plans, such as a 401(k), federal law generally gives a spouse the right to the account unless the spouse signs a written consent to naming someone else.

## Where to find and change them

Beneficiary designations are made and changed on each company's own form, usually through its website or by request. A will or trust does not change them. Your [Important Contacts](contacts.html) document is one place to list each account and who holds it.

You can [write your will](will.html) or [your living trust](trust.html) here.

=== how-to-make-a-will-in-texas
title: How to make a will in Texas
category: State guides
date: 2026-12-11
summary: Texas will rules in plain English: who can make one, how many witnesses you need, when a notary helps, and whether a living trust makes sense.
cta: Start your Texas will free | will.html
---
A Texas will doesn't need a lawyer's letterhead to be valid. It needs the right signatures. Here are the rules in plain English.

## Texas will rules at a glance

- **Who can make one:** Anyone of sound mind who is 18 or older, is or has been married, or is serving in the armed forces
- **Witnesses:** 2, each at least 14 years old, who sign in front of you
- **Notary:** Not required. Adding one makes your will "self-proving"
- **Handwritten will:** Valid without witnesses if it's entirely in your own handwriting

## What "self-proving" means

A self-proving affidavit is a short sworn statement that you and your witnesses sign in front of a notary. It lets the court accept your will later without hunting down your witnesses. Tovakin's Texas will comes with one.

## Will or living trust in Texas?

A will goes through probate court after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Texas is also a [community property state](learn.html#community-property-states), which matters for married couples.

## Your pets

Texas law lets you set up a trust for the care of your animals. Tovakin offers a [Companion Animal Trust](pet-trust.html).

## Signing it

Sign in front of both witnesses (and the notary, for the self-proving part). Your download comes with step-by-step [signing instructions](signing.html).

Sources: [Texas Estates Code chapter 251](https://statutes.capitol.texas.gov/Docs/ES/htm/ES.251.htm) (sections 251.001, 251.051, 251.052, 251.104) and Texas Property Code section 112.037.

=== how-to-make-a-will-in-new-york
title: How to make a will in New York
category: State guides
date: 2026-12-11
summary: New York will rules in plain English: witnesses, the 30-day rule, when a notary helps, and how New York living trusts are signed.
cta: Start your New York will free | will.html
---
New York is a little pickier than most states about how a will is signed. The good news: the rules are short. Here they are in plain English.

## New York will rules at a glance

- **Who can make one:** Anyone 18 or older of sound mind
- **Where you sign:** At the very end of the will. Anything written below your signature doesn't count
- **Witnesses:** At least 2. You sign (or tell them it's your signature) in front of each one
- **Tell them it's your will:** You must tell each witness the document is your will
- **Timing:** Both witnesses sign within the same 30 days, and add their addresses
- **Notary:** Not required. Adding one makes probate easier
- **Handwritten will:** Generally not valid, except for certain service members and mariners

## What a notary adds

Your witnesses can sign a sworn statement in front of a notary saying they watched you sign. The court can accept it instead of calling them in later. Tovakin's New York will comes with one.

## Will or living trust in New York?

A will goes through Surrogate's Court after you die. A funded [living trust](living-trust.html) generally skips that. One New York twist: a living trust has to be signed and notarized (or signed in front of two witnesses) to be valid. Tovakin's New York trust includes the notary section.

## Your pets

New York law lets you set up a trust for the care of your pets. Tovakin offers a [Companion Animal Trust](pet-trust.html).

## Signing it

Your download comes with step-by-step [signing instructions](signing.html) for New York.

Sources: [EPTL 3-2.1](https://www.nysenate.gov/legislation/laws/EPT/3-2.1), [EPTL 7-1.17](https://www.nysenate.gov/legislation/laws/EPT/7-1.17), [EPTL 7-8.1](https://www.nysenate.gov/legislation/laws/EPT/7-8.1) and [SCPA 1406](https://www.nysenate.gov/legislation/laws/SCP/1406).

=== how-to-make-a-will-in-michigan
title: How to make a will in Michigan
category: State guides
date: 2026-12-11
summary: Michigan will rules in plain English: witnesses, handwritten wills, when a notary helps, and whether a living trust makes sense.
cta: Start your Michigan will free | will.html
---
Michigan keeps it pretty simple. Here are the rules for a valid will, in plain English.

## Michigan will rules at a glance

- **Who can make one:** Anyone 18 or older with enough mental capacity
- **Witnesses:** At least 2, who watch you sign (or hear you say it's your signature) and sign soon after
- **Notary:** Not required. A notary, or a signed statement under penalty of perjury, makes your will "self-proved"
- **Handwritten will:** Valid without witnesses if it's dated, signed, and the important parts are in your handwriting

## What "self-proved" means

A self-proving statement, signed by you and your witnesses, lets the court accept your will later without tracking your witnesses down. Tovakin's Michigan will comes with one.

## Will or living trust in Michigan?

A will goes through probate court after you die. A funded [living trust](living-trust.html) generally skips probate and stays private.

## Your pets

Michigan law lets you set up a trust for the care of your pets. Tovakin offers a [Companion Animal Trust](pet-trust.html).

## Signing it

Your download comes with step-by-step [signing instructions](signing.html) for Michigan.

Sources: Michigan Compiled Laws [700.2502](https://legislature.mi.gov/Laws/MCL?objectName=MCL-700-2502), [700.2504](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2504) and 700.2722.

=== how-to-make-a-will-in-virginia
title: How to make a will in Virginia
category: State guides
date: 2026-12-11
summary: Virginia will rules in plain English: two witnesses at the same time, handwritten wills, when a notary helps, and whether a living trust makes sense.
cta: Start your Virginia will free | will.html
---
Virginia has one rule people trip on: both witnesses have to be there at the same time. Here's the rest, in plain English.

## Virginia will rules at a glance

- **Who can make one:** An adult (or emancipated minor) of sound mind
- **Witnesses:** 2, both present at the same time, who sign in front of you
- **Notary:** Not required. Adding one makes your will "self-proved"
- **Handwritten will:** Valid if it's entirely in your handwriting. Later, two people with no stake in it must confirm the handwriting

## What "self-proved" means

You and your witnesses sign a short sworn statement in front of a notary. The court can then accept your will without calling the witnesses in. Tovakin's Virginia will comes with one.

## Will or living trust in Virginia?

A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private.

## Your pets

Virginia law lets you set up a trust for the care of your animals. Tovakin offers a [Companion Animal Trust](pet-trust.html).

## Signing it

Your download comes with step-by-step [signing instructions](signing.html) for Virginia.

Sources: Code of Virginia [64.2-403](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-403/), [64.2-452](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-452/) and [64.2-726](https://law.lis.virginia.gov/vacode/title64.2/chapter7/section64.2-726/).

=== how-to-make-a-will-in-washington
title: How to make a will in Washington
category: State guides
date: 2026-12-11
summary: Washington will rules in plain English: two witnesses, no notary required, handwritten wills, community property, and whether a living trust makes sense.
cta: Start your Washington will free | will.html
---
Washington's will rules fit on a napkin. Here they are in plain English.

## Washington will rules at a glance

- **Who can make one:** Anyone 18 or older of sound mind
- **Witnesses:** 2 or more, who sign at your request while with you (in person, or by video in some cases)
- **Notary:** Not required to make the will valid
- **Handwritten will:** No special rule. It still needs 2 witnesses

## Making probate easier

Your witnesses can also sign a sworn statement saying they watched you sign. The court can accept it without calling them in later. Tovakin's Washington will comes with one.

## Will or living trust in Washington?

A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Washington is also a [community property state](learn.html#community-property-states), and married couples here have one more option: a [community property agreement](learn.html#washington-community-property-agreements).

## Your pets

Washington law lets you set up a trust for the care of your animals. Tovakin offers a [Companion Animal Trust](pet-trust.html).

## Signing it

Your download comes with step-by-step [signing instructions](signing.html) for Washington.

Sources: [RCW 11.12.020](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.020), [RCW 11.20.020](https://app.leg.wa.gov/RCW/default.aspx?cite=11.20.020) and [chapter 11.118 RCW](https://app.leg.wa.gov/rcw/default.aspx?cite=11.118).
`;
