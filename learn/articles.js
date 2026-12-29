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
//      place: Oregon           (optional: this article is only about one state. It comes off the site
//                               while that state is in GV_CLOSED_STATES in js/plans.js)
//      updated: 2026-12-28     (optional: the day you last made a real change to the article)
//      related: slug, slug     (optional: the articles to show under "Keep reading")
//      guides: Probate guides  (optional: list every state's guide of that category under the article)
//      ---
//      Your article text. Leave a blank line between paragraphs.
//
//  In the article text you can use:
//      ## A heading            - a bullet point           **bold**
//      !download Heading | free/file.pdf | Description      (a box with a download button)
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
related: will-vs-living-trust, choosing-an-executor, do-i-need-a-lawyer-to-make-a-will
guides: State guides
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
related: why-a-living-trust, what-is-probate, how-much-does-a-will-cost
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
related: what-is-a-will, what-is-probate, how-much-does-a-will-cost
guides: No-will guides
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
related: how-much-does-a-living-trust-cost, will-vs-living-trust, why-a-living-trust
guides: Trust guides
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
related: do-you-need-a-will-if-you-have-a-trust, how-to-fund-a-living-trust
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
related: what-is-probate, what-is-a-will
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
related: child-travel-consent-letter, leaving-money-to-children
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
related: does-my-spouse-have-power-of-attorney, what-a-power-of-attorney-lets-someone-do
---
A will only takes effect after you die. Two other documents help if you become unable to make decisions while you are alive: a power of attorney and a health care directive.

## Durable power of attorney

A power of attorney lets you name someone, called your agent, to handle your financial and legal affairs. This might include paying bills, managing accounts, filing taxes or dealing with property. A "durable" power of attorney stays in effect if you become incapacitated, which is when it is most needed. It ends when you die, at which point your executor takes over.

## Health care directive

A health care directive covers medical decisions. It usually has two parts:

- **A health care agent.** This is the person you name to make medical decisions for you if you can't.
- **Your treatment wishes.** This is sometimes called a living will. It records your preferences about things like life support and pain relief. See [how to make a living will](learn.html#how-to-make-a-living-will).

## HIPAA authorization

Privacy law limits who can see your medical records. A HIPAA authorization names the people allowed to receive your health information, so your agent and family can talk to your doctors.

## Without these documents

Without these documents, your family may have to ask a court to appoint a guardian or conservator to make decisions for you. That process can be slow, expensive and public.

## Agents and backups

The agent under each document can be the same person or different people, and each document can name backups.

Requirements for these documents, including how they are signed, differ by state.

You can [write your durable power of attorney](dpoa.html) here.

=== what-is-probate
title: What is probate? How it works, time and cost
category: Trusts
date: 2026-10-26
updated: 2026-12-29
summary: Probate is the court process that settles a person's estate after death. See what probate court does, how long it takes, what it costs and how to avoid it.
image: learn-probate
alt: Illustration of a probate court filing
cta: Start your living trust free | trust.html
related: how-to-put-your-house-in-a-living-trust, beneficiary-designations, dying-without-a-will
guides: Probate guides
---
Probate is the court process that settles a person's estate after they die. The court decides whether the will is valid, appoints someone to handle the estate, and makes sure debts are paid before the property goes to the people who inherit it. If there is no will, state law decides who inherits.

## What does probate mean?

People use the word in two ways. In the narrow sense, probate means proving to a court that a will is valid. In everyday use, it means the whole job of settling an estate through the court, whether or not there was a will.

## What is probate court?

Probate court is the court that handles wills and estates. In some states it is a separate court, and in others it is part of the regular trial court. The name varies too. In New York, for example, it is called Surrogate's Court.

A probate court generally:

- decides whether a will is valid
- appoints the person who handles the estate, called the executor, administrator or personal representative
- gives that person the papers banks and others ask for before they release property
- settles disputes between family members, creditors and beneficiaries

## How probate works, step by step

- **Someone files with the court.** Usually the executor named in the will files the will, a death certificate and a petition in the county where the person lived.
- **The court appoints a personal representative.** This is normally the executor named in the will. Without a will, the court appoints someone, often a close relative.
- **Heirs and creditors are told.** Creditors get a set time to make claims.
- **Property is listed and valued.** Some estates need an appraisal.
- **Debts, taxes and expenses are paid.** They come out of the estate, not out of the family's own pockets in most cases.
- **What is left is distributed.** It goes to the people named in the will, or to relatives under state law.

Not every case means a trip to the courthouse. Many states have an informal version for estates no one is fighting over. In Massachusetts, for example, informal probate is handled by a magistrate with [no hearings](https://www.mass.gov/info-details/learn-about-the-types-of-probate-for-an-estate).

!download Free probate checklist | free/tovakin-probate-checklist.pdf | Two printable pages for families and executors: the steps in order, the papers to gather and the dates to know. No sign-up needed.

## What goes through probate, and what doesn't

Probate is generally for property that was in the person's name alone, with no beneficiary named.

| Property | Goes through probate? |
|---|---|
| A home in the person's name alone | Usually yes |
| A bank account in one name with no beneficiary | Usually yes |
| Life insurance or a retirement account with a living beneficiary | No |
| A bank or brokerage account with a payable or transfer on death beneficiary | No |
| Property owned jointly with a right of survivorship | Not when the first owner dies |
| Property held in a living trust | No |

See [accounts that pass outside your will](learn.html#beneficiary-designations) for how beneficiary forms work.

## Probate of a will: does a will avoid probate?

No. A will tells the court what you want, but the will itself goes through probate. What a will does is let you choose who inherits and who is in charge. If you die without one, state law makes those choices. See [what happens if you die without a will](learn.html#dying-without-a-will).

## How long does probate take?

Often six months to a year and a half. The American Bar Association says the average estate finishes in [six to nine months](https://www.americanbar.org/groups/public_education/resources/law_issues_for_consumers/probate_howlong/). California's courts say formal probate there typically takes [9 to 18 months](https://selfhelp.courts.ca.gov/probate/formal-probate), and sometimes longer. Disputes, property that is hard to sell and tax questions add time.

## How much does probate cost?

It depends on the state and the size of the estate. FindLaw puts the usual total at [3% to 5% of the estate's value](https://www.findlaw.com/estate/probate/what-is-probate.html). The costs can include:

- **Court filing fees**, from under $50 to several hundred dollars
- **Lawyer fees**, which are often the largest part
- **The personal representative's fee**, if they choose to take one
- **Appraisals, notices and a bond**, when they are required

These costs are normally paid by the estate, which leaves less for the people who inherit.

## Do small estates need probate?

Often not the full version. Most states have a shorter process for estates under a set amount, and the amount differs widely. A few examples:

| State | Small estate limit | Main conditions |
|---|---|---|
| [Texas](learn.html#how-to-avoid-probate-in-texas) | $75,000 | Doesn't count the homestead. No will being probated |
| [Utah](learn.html#how-to-avoid-probate-in-utah) | $100,000 | No real estate |
| [New York](learn.html#how-to-avoid-probate-in-new-york) | $50,000 | Personal property only, no real estate |
| [Massachusetts](learn.html#how-to-avoid-probate-in-massachusetts) | $25,000 | Personal property only, not counting a car |

## Why people try to avoid probate

- **Time.** Your family may wait months before property can be passed on.
- **Cost.** Fees come out of what you leave behind.
- **Privacy.** Probate files are generally public, so anyone can read the will.
- **More than one state.** Real estate in another state can mean a second probate there.

Probate isn't always bad. For a simple estate it can be straightforward, and a judge's supervision helps when people disagree.

## How to avoid probate

- **A living trust.** Property you put in the trust passes to the people you choose without probate. It works for almost anything you own, including your home. See [what a living trust is](learn.html#what-is-a-living-trust) and [what one costs](learn.html#how-much-does-a-living-trust-cost).
- **Beneficiary designations.** Name a beneficiary on life insurance, retirement accounts and bank accounts.
- **Joint ownership with a right of survivorship.** The property passes to the surviving owner.
- **Transfer on death deeds.** Some states let you name who gets your home on a recorded deed.

With Tovakin you can [make a living trust online](living-trust.html) and read the whole document before you pay.

## Frequently asked questions

**Is probate always required?** No. It is generally needed only for property that was in the person's name alone and has no beneficiary. Small estates can often use a shorter process.

**Who starts probate?** Usually the executor named in the will. If there is no will, a spouse, adult child or other close relative often asks the court to appoint them.

**What happens if you don't file for probate?** Property in the person's name alone can stay stuck, because banks and buyers need proof of who has authority over it. Many states also set deadlines for turning in the will or opening a case.

**Does a living trust avoid probate?** Yes, for the property that is actually in the trust. Anything left out may still need probate, so [fund the trust](learn.html#how-to-fund-a-living-trust) after you sign it.

**Do you need a lawyer for probate?** It depends on the state and the estate. Some simple estates are handled without one. Get a lawyer's help if there is a dispute, a business, large debts or possible estate tax.

## Sources

- [Texas Law Help](https://texaslawhelp.org/article/probate-court-basics): probate court basics and the Texas small estate limit
- [Massachusetts courts](https://www.mass.gov/info-details/learn-about-the-types-of-probate-for-an-estate): types of probate and voluntary administration
- [Utah courts](https://www.utcourts.gov/en/self-help/case-categories/probate/informal-probate.html): informal probate and small estates
- [New York SCPA 1301](https://www.nysenate.gov/legislation/laws/SCP/1301): small estates
- [California courts](https://selfhelp.courts.ca.gov/probate/formal-probate): how long formal probate takes
- [American Bar Association](https://www.americanbar.org/groups/public_education/resources/law_issues_for_consumers/probate_howlong/): how long probate takes
- [FindLaw](https://www.findlaw.com/estate/probate/what-is-probate.html): costs

=== how-to-fund-a-living-trust
title: How to fund a living trust (and why it matters)
category: Trusts
date: 2026-11-02
summary: A living trust only controls what's actually in it. Here is what "funding" means and how different kinds of property are moved in.
image: learn-keys
alt: A hand holding house keys at a front door
related: how-to-put-your-house-in-a-living-trust, beneficiary-designations
---
Signing a living trust is only the first step. A trust can only manage and pass on the property that is actually in it. Moving your property into the trust is called "funding" it, and a trust that is never funded may not avoid probate at all.

## Why funding matters

If you die with property still in your own name, that property may have to go through probate, even though you have a trust. A pour-over will catches it and sends it to the trust, but usually only after probate. See [what a pour-over will is](learn.html#what-is-a-pour-over-will).

## How different property is moved

- **Your home and other real estate.** A new deed transfers the property from you to yourself as trustee. The deed is then recorded with the county. See [how to put your house in a living trust](learn.html#how-to-put-your-house-in-a-living-trust).
- **Bank and investment accounts.** Your bank or brokerage retitles the account in the trust's name, or opens a new account for the trust. Each institution has its own forms.
- **Personal belongings.** Furniture, jewelry, art and similar items are usually moved by a written assignment of personal property to the trust.
- **Vehicles.** Some people retitle vehicles; others leave them out, since many states have simpler ways to transfer a vehicle.
- **Retirement accounts.** IRAs and 401(k)s are usually not retitled to a trust. Instead, you name beneficiaries on the account. Changing the owner of a retirement account can have tax consequences.
- **Life insurance.** You can name the trust, or individual people, as beneficiary.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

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
image: learn-poa-powers
alt: Illustration of a durable power of attorney
related: does-my-spouse-have-power-of-attorney, how-much-does-a-power-of-attorney-cost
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
- **Act after you die.** A power of attorney ends at death. After that, your will or trust controls. See [how long a power of attorney lasts](learn.html#how-long-does-a-power-of-attorney-last).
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
related: does-my-spouse-have-power-of-attorney, power-of-attorney-and-health-care-directive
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
image: learn-money-children
alt: Illustration of a will with a parent and child badge
related: choosing-a-guardian, child-travel-consent-letter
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

=== child-travel-consent-letter
title: Child travel consent letter: what it should say
category: Children
date: 2026-12-28
summary: When a child travels without both parents, a signed and notarized consent letter can prevent trouble at the border. See who signs and what it should say.
image: learn-guardian
alt: A mother and her young daughter laughing together on a couch
cta: Start your travel consent | minor-travel.html
related: choosing-a-guardian, leaving-money-to-children
---
A child travel consent letter is a signed statement from a parent saying their child has permission to travel with another adult, with only one parent, or alone. The United States doesn't require one for a child to leave the country, but other countries may ask for it, and the federal government recommends having it notarized.

## When you need a consent letter

| Who the child travels with | Who should sign | Is a letter a good idea? |
|---|---|---|
| Both parents | No one | Not usually needed |
| One parent | The parent who stays home | Yes, for travel abroad |
| Grandparent, relative or friend | Both parents | Yes |
| School, team or church group | Both parents | Yes. Ask if the group has its own form |
| Alone | Both parents | Yes. Ask the airline about its rules too |

The signing advice comes from [USA.gov](https://www.usa.gov/travel-documents-children). Many countries check for international child abduction at the border, so a child who isn't with both parents may get extra questions.

## Is a consent letter required by law?

Not by the United States. The State Department says the U.S. [does not require evidence of both parents' permission](https://travel.state.gov/en/international-travel/planning/personal-needs/minors.html) for a minor to travel internationally. Some other countries do, and their rules change. Before you book, check the State Department's page for the country and ask its embassy or consulate.

Canada is a good example. It says a letter isn't legally required, but that not having one [may cause delays or a refusal](https://travel.gc.ca/travelling/children/consent-letter) to enter or leave a country.

## What a child travel consent letter should include

- The child's full name and date of birth
- Each parent's name, address and phone number
- The name of the adult traveling with the child, and how they know the child
- Where the child is going, and the travel dates
- A clear statement that the parent gives permission for the trip
- Each parent's signature and the date
- A notary's certificate

USA.gov also suggests writing the letter in English.

## Does it need to be notarized?

USA.gov says a notarized letter is preferred, and the State Department says some countries require one. A notary checks who is signing, which makes the letter harder to question. Bring the signed original on the trip, not only a photo of it.

If the parents live apart, they don't have to sign together. Each parent can sign in front of a different notary, on a different day.

## If one parent has sole custody

Some countries accept proof of sole legal custody in place of the other parent's letter. Carry a copy of the court order. If the other parent has died, a copy of the death certificate can answer the question. If a custody order limits travel, follow the order, and talk to a family lawyer if you aren't sure what it allows.

## What about medical care on the trip?

Permission to travel is not permission to make medical decisions. If your child gets sick or hurt while you can't be reached, a doctor may want to see that the adult with them is allowed to consent to treatment.

A medical power of attorney for a minor gives that adult written authority for a limited time. State rules differ on how long it lasts and how it must be signed. Pack a copy of your child's insurance card and a list of allergies and medicines as well.

## Other documents to carry

- **Passport.** Children need their own travel documents, even infants.
- **Birth certificate.** The State Department says to always bring a copy of each child's birth certificate, or other evidence of your legal relationship.
- **Custody papers,** if they apply to your family.
- **A visa,** if the country asks for one.

## Do you need a letter for travel inside the United States?

Usually not. A letter is mostly for border and airline questions on trips abroad. But if your child is flying alone, the airline sets the rules. The Department of Transportation says there are [no federal rules for unaccompanied minors](https://www.transportation.gov/airconsumer/when-kids-fly-alone) and that airlines have their own procedures and charges, so ask before you book.

Written permission for medical care can still matter on a trip across the state, such as a week with grandparents or at camp.

## Make your travel consent online

Tovakin's [minor travel and medical authorization](minor-travel.html) is $29. You answer a few questions, and it writes the travel consent with a notary certificate for your state. In most states we serve, it also includes a medical power of attorney for the adult caring for your child. Parents can sign together or separately, and you can read all of it before you pay.

## Frequently asked questions

**Can a child travel with grandparents without a consent letter?** Often, yes, especially inside the United States. For a trip abroad, carry a notarized letter signed by both parents, since the other country may ask for it.

**Does one parent need the other's permission to travel?** The U.S. doesn't ask for proof when you leave, but the country you're visiting might, and your custody order may have its own rules.

**How long is a travel consent letter good for?** Usually for the trip and dates written in it. A separate letter for each trip is the safest choice for travel abroad.

**Is a consent letter the same as guardianship?** No. A letter gives permission for a trip. It doesn't change who has custody. To name who would raise your children if you died, see [naming a guardian for your children](learn.html#choosing-a-guardian).

## Sources

- [USA.gov](https://www.usa.gov/travel-documents-children): international travel documents for children
- [U.S. State Department](https://travel.state.gov/en/international-travel/planning/personal-needs/minors.html): traveling with minors
- [Government of Canada](https://travel.gc.ca/travelling/children/consent-letter): consent letters for children
- [U.S. Department of Transportation](https://www.transportation.gov/airconsumer/when-kids-fly-alone): when kids fly alone

=== planning-for-your-pets
title: Planning for your pets
category: Pets
date: 2026-11-22
summary: Pets can't inherit, but you can name who will care for them and leave money for their care. Here's how.
image: learn-pets
alt: A woman hugging her dog outdoors
related: what-is-a-will, update-your-will-or-trust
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
image: learn-life-events
alt: Illustration of a will with a calendar
related: beneficiary-designations, after-you-sign-your-documents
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
related: update-your-will-or-trust, choosing-an-executor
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
image: learn-community-property
alt: Illustration of a will with a half-and-half badge
related: dying-without-a-will, beneficiary-designations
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

- **Washington** lets spouses and registered domestic partners sign a [community property agreement](learn.html#washington-community-property-agreements) (RCW 26.16.120) that can pass community property to the survivor.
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
place: Washington
category: Wills
date: 2026-10-27
summary: Washington lets spouses and registered domestic partners sign an agreement about their community property, including what happens to it when one of them dies. Here is what the law provides.
image: learn-wa-cpa
alt: Illustration of a community property agreement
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
image: learn-trust-differences
alt: Illustration of a living trust with a comparison badge
related: what-is-probate, how-much-does-a-living-trust-cost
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
image: learn-beneficiaries
alt: Illustration of a beneficiary designation form
related: what-is-probate, update-your-will-or-trust
---
Some property doesn't follow your will at all. Life insurance, retirement accounts and certain bank and investment accounts pass to whoever is named on the account's beneficiary form. This is called a beneficiary designation, and it generally controls even if your will or trust says something different.

## Property that usually passes this way

- **Life insurance.** The policy pays the beneficiaries named with the insurance company.
- **Retirement accounts.** IRAs, 401(k)s, 403(b)s and similar plans pass to the beneficiaries named with the plan or account custodian.
- **Payable-on-death (POD) bank accounts.** A bank account with a POD beneficiary passes to that person at death.
- **Transfer-on-death (TOD) accounts.** Brokerage accounts can name a TOD beneficiary in the same way.
- **Transfer-on-death deeds and vehicle titles.** Some states allow a home or a vehicle to name a beneficiary. Whether this is available depends on the state. For a deed, [DeedClaim](https://www.deedclaim.com/) prepares them online in many of the states that allow them. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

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
image: learn-state-texas
alt: Tovakin guide to making a will in Texas
cta: Start your Texas will free | will.html
---
A Texas will is valid without a lawyer if it is in writing, signed by you, and signed by two witnesses who are at least 14. Add a notarized self-proving affidavit and your family can skip tracking down those witnesses later.

## Texas will rules at a glance

| Requirement | Texas rule | Law |
|---|---|---|
| Who can make a will | Sound mind, and 18 or older, married or once married, or serving in the armed forces | [Estates Code 251.001](https://statutes.capitol.texas.gov/docviewer/?docName=ES.251.htm) |
| Form | In writing and signed by you, or by someone signing for you in your presence and at your direction | [251.051](https://statutes.capitol.texas.gov/docviewer/?docName=ES.251.htm) |
| Witnesses | Two or more credible witnesses, at least 14, who sign in your presence | [251.051](https://statutes.capitol.texas.gov/docviewer/?docName=ES.251.htm) |
| Notary | Not required for a valid will. Needed only for the optional self-proving affidavit | [251.104](https://statutes.capitol.texas.gov/docviewer/?docName=ES.251.htm) |
| Handwritten will | Valid without witnesses if written wholly in your handwriting | [251.052](https://statutes.capitol.texas.gov/docviewer/?docName=ES.251.htm) |
| Gifts to a witness | Can be void unless another disinterested person backs up the witness's testimony | [254.002](https://statutes.capitol.texas.gov/docviewer/?docName=ES.254.htm) |

## Who can make a will, and who can witness it

You can make a Texas will if you are of sound mind and meet one of three conditions when you sign: you are 18 or older, you are or have been married, or you serve in the U.S. armed forces, an auxiliary, or the U.S. Maritime Service.

Your witnesses must be at least 14 and must sign the will in their own handwriting while you are present. Texas requires at least two.

**Pick witnesses who get nothing under your will.** If a witness is also a beneficiary, their gift can be void unless another disinterested person confirms their testimony. Even then, a witness who would have inherited without a will keeps only up to that inheritance amount.

- Good witnesses: adult friends, neighbors, coworkers, bank or office staff
- Avoid: your spouse, children, anyone else who receives a gift, and your executor if they also inherit

## Self-proving affidavits and notaries

A self-proving affidavit lets a Texas court accept your will without calling your witnesses to testify. It is optional, but it saves your family time and cost during probate, especially if your witnesses move or pass away.

You and your witnesses sign a sworn affidavit in front of a notary or another officer who can give oaths. The officer adds their seal, and the affidavit is attached to the will. You can do this when you sign the will or any time later while you and both witnesses are living. Tovakin's Texas will includes the affidavit, so you can complete it at the same meeting.

**Tip:** Many banks, UPS stores and law offices have a notary on site. Call ahead and ask whether they can also provide two witnesses.

## Handwritten wills in Texas

Texas accepts a will written entirely in your own handwriting without any witnesses. Every word has to be in your handwriting: a typed or fill-in-the-blank form you sign does not count. You can make it self-proved during your life by attaching your own sworn affidavit. Without one, your family will usually need people who know your handwriting to confirm it in court.

## Community property, probate and living trusts

**Community property.** Texas is a [community property state](learn.html#community-property-states). Property earned or bought during a marriage is generally owned half by each spouse, so your will controls only your half of community property plus your separate property.

**Probate with a will.** A will still goes through probate, but Texas offers simpler paths than many states:

| Option | What it does | Needs a will? |
|---|---|---|
| Independent administration | Your executor settles the estate with little court supervision. Most Texas wills ask for it | Usually requested in the will |
| Muniment of title | The court accepts the will as proof of who owns property, with no full administration. Used when there are no debts other than mortgages or liens | Yes |
| Small estate affidavit | Heirs collect property of $75,000 or less, not counting the homestead and exempt property | No: only for estates without a will |

Source: [Texas State Law Library, informal probate methods](https://guides.sll.texas.gov/probate/informal-methods)

**Will or living trust?** A will is simpler and costs less. A funded [living trust](living-trust.html) passes property without probate and keeps the details private. Compare them in [Will or living trust: how they differ](learn.html#will-vs-living-trust). Read [how to make a living trust in Texas](learn.html#how-to-make-a-living-trust-in-texas).

**Pets.** Texas law allows a trust for the care of an animal that is alive during your lifetime ([Property Code 112.037](https://statutes.capitol.texas.gov/docviewer/?docName=PR.112.htm)). Tovakin offers a [Companion Animal Trust](pet-trust.html).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two witnesses who are at least 14 and receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign and date the will while both witnesses watch.
- Each witness signs in their own handwriting while you are present.
- Sign the self-proving affidavit with your witnesses in front of the notary.
- Keep the pages together and store the original where your executor can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Texas, plus the self-proving affidavit ready for your notary.

## Frequently asked questions

**Does a will have to be notarized in Texas?** No. A notary is needed only for the optional self-proving affidavit, which makes probate easier.

**How many witnesses does a Texas will need?** At least two, each 14 or older, who sign in your presence.

**Is a handwritten will valid in Texas?** Yes, if it is written entirely in your own handwriting and signed. It needs no witnesses.

**Do I need a lawyer to make a will in Texas?** No. Texas law sets signing rules, not a lawyer requirement. Talk to an attorney if your situation is complex.

## More Texas guides

- [How to make a living trust in Texas](learn.html#how-to-make-a-living-trust-in-texas)
- [What happens if you die without a will in Texas](learn.html#what-happens-if-you-die-without-a-will-in-texas)
- [How to avoid probate in Texas](learn.html#how-to-avoid-probate-in-texas)

## Sources

- [Texas Estates Code chapter 251](https://statutes.capitol.texas.gov/docviewer/?docName=ES.251.htm): sections 251.001, 251.051, 251.052, 251.103, 251.104 and 251.107
- [Texas Estates Code chapter 254](https://statutes.capitol.texas.gov/docviewer/?docName=ES.254.htm): section 254.002, gifts to witnesses
- [Texas Property Code chapter 112](https://statutes.capitol.texas.gov/docviewer/?docName=PR.112.htm): section 112.037, trusts for animals
- [Texas State Law Library: informal probate methods](https://guides.sll.texas.gov/probate/informal-methods)

=== how-to-make-a-will-in-new-york
title: How to make a will in New York
category: State guides
date: 2026-12-11
summary: New York will rules in plain English: witnesses, the 30-day rule, when a notary helps, and how New York living trusts are signed.
cta: Start your New York will free | will.html
image: learn-state-new-york
alt: Tovakin guide to making a will in New York
---
A New York will is valid without a lawyer if you are 18 or older, of sound mind, and you sign it at the very end in front of two witnesses, tell them it is your will, and they sign within 30 days. New York is a little pickier than most states about these steps, so it pays to get them right.

## New York will rules at a glance

| Requirement | New York rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older of sound mind and memory | [EPTL 3-1.1](https://www.nysenate.gov/legislation/laws/EPT/3-1.1) |
| Where you sign | At the very end. Anything written below your signature, other than the witness clause, has no effect | [EPTL 3-2.1](https://www.nysenate.gov/legislation/laws/EPT/3-2.1) |
| Witnesses | At least two. You sign in front of each one, or tell each one the signature is yours | [EPTL 3-2.1](https://www.nysenate.gov/legislation/laws/EPT/3-2.1) |
| Telling the witnesses | You must tell each witness the document is your will | [EPTL 3-2.1](https://www.nysenate.gov/legislation/laws/EPT/3-2.1) |
| Timing | Both witnesses sign within one 30-day period, and add their home addresses | [EPTL 3-2.1](https://www.nysenate.gov/legislation/laws/EPT/3-2.1) |
| Notary | Not required. Used only for the optional witness affidavit | [SCPA 1406](https://www.nysenate.gov/legislation/laws/SCP/1406) |
| Handwritten will | Valid only for certain service members during armed conflict and mariners at sea | [EPTL 3-2.2](https://www.nysenate.gov/legislation/laws/EPT/3-2.2) |
| Gifts to a witness | Void unless two other witnesses who take nothing also signed. The witness keeps up to their no-will share | [EPTL 3-3.2](https://www.nysenate.gov/legislation/laws/EPT/3-3.2) |

## Who can make a will, and who can witness it

You can make a New York will if you are 18 or older and of sound mind and memory.

Sign at the very end of the will. Your witnesses must each see you sign, or hear you say the signature is yours, and you must tell each of them the document is your will. Both witnesses then sign within the same 30-day period. At your request, they also write their home addresses, though a missing address does not void the will.

**Pick witnesses who get nothing under your will.** A gift to a witness is void unless at least two other witnesses who take nothing also signed. Even then, the witness keeps only up to what they would have inherited without a will ([EPTL 3-3.2](https://www.nysenate.gov/legislation/laws/EPT/3-3.2)).

## What a notary adds

Your witnesses can sign a sworn affidavit in front of a notary or another officer who can give oaths. It states the facts they would otherwise tell the court: that the will is genuine, was properly signed, and that you were competent and not under pressure. The Surrogate's Court accepts it as if the witnesses had testified, unless someone objects ([SCPA 1406](https://www.nysenate.gov/legislation/laws/SCP/1406)). Tovakin's New York will comes with one.

**Tip:** Do the affidavit at the signing, while you and both witnesses are in the same room.

## Handwritten wills in New York

New York generally does not accept handwritten wills that skip the signing steps above. The exceptions are members of the armed forces serving during a war or armed conflict, people serving with them, and mariners at sea. Those wills expire one year after discharge, or three years after a mariner makes one ([EPTL 3-2.2](https://www.nysenate.gov/legislation/laws/EPT/3-2.2)).

## Probate, small estates and estate tax

**Small estates.** If personal property is worth $50,000 or less, the Surrogate's Court offers a simpler voluntary administration process, with or without a will ([SCPA 1301](https://www.nysenate.gov/legislation/laws/SCP/1301)).

**Estate tax.** New York has its own estate tax. For deaths in 2026, an estate must file if the federal gross estate plus certain gifts is more than $7,350,000 ([New York Department of Taxation and Finance](https://www.tax.ny.gov/pit/estate/etidx.htm)).

**Will or living trust in New York?** A will goes through Surrogate's Court after you die. A funded [living trust](living-trust.html) generally skips that. One New York twist: a living trust has to be signed and notarized, or signed in front of two witnesses, to be valid ([EPTL 7-1.17](https://www.nysenate.gov/legislation/laws/EPT/7-1.17)). Tovakin's New York trust includes the notary section. Read [how to make a living trust in New York](learn.html#how-to-make-a-living-trust-in-new-york).

**Your pets.** New York law lets you set up a trust for the care of your pets ([EPTL 7-8.1](https://www.nysenate.gov/legislation/laws/EPT/7-8.1)). Tovakin offers a [Companion Animal Trust](pet-trust.html).

**Keeping your will current.** Divorce or annulment cancels gifts to a former spouse and removes them as executor or trustee, unless the will says otherwise ([EPTL 5-1.4](https://www.nysenate.gov/legislation/laws/EPT/5-1.4)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the witness affidavit, book a notary for the same meeting.
- Tell your witnesses the document is your will.
- Sign at the very end, in front of both witnesses.
- Both witnesses sign and add their home addresses, all on the same day if possible.
- Your witnesses sign the affidavit in front of the notary.
- Store the original where your executor can find it.

Your download comes with step-by-step [signing instructions](signing.html) for New York.

## Frequently asked questions

**Does a will have to be notarized in New York?** No. A notary is needed only for the optional witness affidavit, which makes probate easier.

**How many witnesses does a New York will need?** At least two, who both sign within one 30-day period after you tell them the document is your will.

**Is a handwritten will valid in New York?** Generally no. Only certain service members and mariners can use one.

**Does New York have an estate tax?** Yes. For deaths in 2026, estates over $7,350,000 must file a New York return.

## More New York guides

- [How to make a living trust in New York](learn.html#how-to-make-a-living-trust-in-new-york)
- [What happens if you die without a will in New York](learn.html#what-happens-if-you-die-without-a-will-in-new-york)
- [How to avoid probate in New York](learn.html#how-to-avoid-probate-in-new-york)

## Sources

- [EPTL 3-1.1](https://www.nysenate.gov/legislation/laws/EPT/3-1.1): who may make a will
- [EPTL 3-2.1](https://www.nysenate.gov/legislation/laws/EPT/3-2.1): signing and witnesses
- [EPTL 3-2.2](https://www.nysenate.gov/legislation/laws/EPT/3-2.2): handwritten and oral wills
- [EPTL 3-3.2](https://www.nysenate.gov/legislation/laws/EPT/3-3.2): witnesses who are beneficiaries
- [EPTL 5-1.4](https://www.nysenate.gov/legislation/laws/EPT/5-1.4): effect of divorce
- [EPTL 7-1.17](https://www.nysenate.gov/legislation/laws/EPT/7-1.17) and [EPTL 7-8.1](https://www.nysenate.gov/legislation/laws/EPT/7-8.1): living trusts and pet trusts
- [SCPA 1301](https://www.nysenate.gov/legislation/laws/SCP/1301) and [SCPA 1406](https://www.nysenate.gov/legislation/laws/SCP/1406): small estates and witness affidavits
- [New York Department of Taxation and Finance: estate tax](https://www.tax.ny.gov/pit/estate/etidx.htm)

=== how-to-make-a-will-in-michigan
title: How to make a will in Michigan
category: State guides
date: 2026-12-11
summary: Michigan will rules in plain English: witnesses, handwritten wills, when a notary helps, and whether a living trust makes sense.
cta: Start your Michigan will free | will.html
image: learn-state-michigan
alt: Tovakin guide to making a will in Michigan
---
A Michigan will is valid without a lawyer if you are 18 or older with enough mental capacity, and two witnesses each see you sign or acknowledge the will and then sign it. Michigan also accepts a dated handwritten will with no witnesses at all.

## Michigan will rules at a glance

| Requirement | Michigan rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older with sufficient mental capacity | [MCL 700.2501](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2501) |
| Signing | You sign, or someone signs your name in your conscious presence at your direction | [MCL 700.2502](https://legislature.mi.gov/Laws/MCL?objectName=MCL-700-2502) |
| Witnesses | At least two, each signing within a reasonable time after seeing you sign or acknowledge the will | [MCL 700.2502](https://legislature.mi.gov/Laws/MCL?objectName=MCL-700-2502) |
| Notary | Not required. A notary, or a statement under penalty of perjury, makes the will self-proved | [MCL 700.2504](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2504) |
| Handwritten will | Valid without witnesses if it is dated and your signature and the important parts are in your handwriting | [MCL 700.2502](https://legislature.mi.gov/Laws/MCL?objectName=MCL-700-2502) |
| Gifts to a witness | An interested witness does not make the will or any gift invalid | [MCL 700.2505](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2505) |

## Who can make a will, and who can witness it

You can make a Michigan will if you are 18 or older and have sufficient mental capacity. That means you understand the will gives away your property after death, know roughly what you own, know who your close family is, and understand what signing the will does ([MCL 700.2501](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2501)).

At least two witnesses must each see you sign, or hear you acknowledge your signature or the will, and then sign within a reasonable time. They do not have to sign at the same moment.

**Pick witnesses who get nothing under your will.** Michigan does not void a gift to a witness, but witnesses who receive nothing make the will harder to challenge.

## What "self-proved" means

A self-proved will is easier to admit to probate because the signing is already documented. Michigan gives you two ways to do it ([MCL 700.2504](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2504)):

- **With a notary:** you acknowledge the will and your two witnesses make sworn statements in front of a notary or another officer who can give oaths, at the signing or later.
- **Without a notary:** you and your witnesses sign a dated statement that begins "I certify (or declare) under penalty for perjury under the law of the state of Michigan that..."

Tovakin's Michigan will comes with a self-proving statement.

## Handwritten wills in Michigan

Michigan accepts a handwritten will, called a holographic will, with or without witnesses, if it is dated and your signature and the will's important parts are in your own handwriting ([MCL 700.2502](https://legislature.mi.gov/Laws/MCL?objectName=MCL-700-2502)). Handwritten wills often leave out key details, so a typed, witnessed will is easier for your family to use.

## Probate, small estates and living trusts

**Small estates.** If an estate has no real estate and is worth $50,000 or less after liens, an amount adjusted each year for inflation, heirs can collect property with a sworn statement once 28 days have passed since the death ([MCL 700.3983](https://legislature.mi.gov/Laws/MCL?objectName=mcl-700-3983)).

**Will or living trust in Michigan?** A will goes through probate court after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Michigan](learn.html#how-to-make-a-living-trust-in-michigan).

**Your pets.** Michigan law lets you set up a trust for the care of your pets (MCL 700.2722). Tovakin offers a [Companion Animal Trust](pet-trust.html).

**Keeping your will current.** Divorce or annulment revokes gifts to a former spouse and their relatives, and removes them as executor or trustee, unless the will or a court order says otherwise ([MCL 700.2807](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2807)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- Sign in front of your witnesses, or tell each of them the signature and the will are yours.
- Each witness signs the will soon afterward.
- You and your witnesses sign the self-proving statement, under penalty of perjury or in front of a notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Michigan.

## Frequently asked questions

**Does a will have to be notarized in Michigan?** No. You can make it self-proved with a notary or with a statement signed under penalty of perjury.

**How many witnesses does a Michigan will need?** At least two, each signing within a reasonable time after seeing you sign or acknowledge the will.

**Is a handwritten will valid in Michigan?** Yes, if it is dated and your signature and the important parts are in your handwriting.

## More Michigan guides

- [How to make a living trust in Michigan](learn.html#how-to-make-a-living-trust-in-michigan)
- [What happens if you die without a will in Michigan](learn.html#what-happens-if-you-die-without-a-will-in-michigan)
- [How to avoid probate in Michigan](learn.html#how-to-avoid-probate-in-michigan)

## Sources

- [MCL 700.2501](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2501): who may make a will
- [MCL 700.2502](https://legislature.mi.gov/Laws/MCL?objectName=MCL-700-2502): signing, witnesses and handwritten wills
- [MCL 700.2504](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2504): self-proved wills
- [MCL 700.2505](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2505): who may witness
- [MCL 700.2807](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2807): effect of divorce
- [MCL 700.3983](https://legislature.mi.gov/Laws/MCL?objectName=mcl-700-3983): small estates

=== how-to-make-a-will-in-virginia
title: How to make a will in Virginia
category: State guides
date: 2026-12-11
summary: Virginia will rules in plain English: two witnesses at the same time, handwritten wills, when a notary helps, and whether a living trust makes sense.
cta: Start your Virginia will free | will.html
image: learn-state-virginia
alt: Tovakin guide to making a will in Virginia
---
A Virginia will is valid without a lawyer if you are an adult of sound mind and you sign it in front of two witnesses who are there at the same time. That last part is the rule people trip on most.

## Virginia will rules at a glance

| Requirement | Virginia rule | Law |
|---|---|---|
| Who can make a will | Anyone who is not of unsound mind or an unemancipated minor | [Va. Code 64.2-401](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-401/) |
| Signing | You sign, or someone signs for you in your presence and at your direction | [64.2-403](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-403/) |
| Witnesses | At least two, present at the same time, who sign in your presence | [64.2-403](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-403/) |
| Notary | Not required. Used only to make the will self-proved | [64.2-452](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-452/) |
| Handwritten will | Valid if wholly in your handwriting. Two disinterested witnesses must later confirm the handwriting | [64.2-403](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-403/) |
| Witness who inherits | Not disqualified from testifying because of an interest in the will | [64.2-405](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-405/) |

## Who can make a will, and who can witness it

You can make a Virginia will if you are an adult, or an emancipated minor, of sound mind.

Sign the will, or acknowledge it, while both witnesses are present at the same time. Each witness then signs in your presence. They do not have to sign in front of each other, but both must be there when you sign or acknowledge ([64.2-403](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-403/)).

**Pick witnesses who get nothing under your will.** Virginia does not disqualify a beneficiary from testifying about the will, but witnesses who receive nothing make it harder to challenge.

## What "self-proved" means

You acknowledge the will and each witness signs an affidavit in front of a notary or another officer who can give oaths. The officer's certificate is attached to the will. The court then accepts the affidavits as if the witnesses had testified in person. You can do this at the signing or any time later ([64.2-452](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-452/)). Tovakin's Virginia will comes with one.

**Tip:** Many banks, UPS stores and law offices have a notary on site. Ask whether they can also provide two witnesses.

## Handwritten wills in Virginia

Virginia accepts a will wholly in your own handwriting without witnesses at the signing. After your death, at least two disinterested witnesses must prove the will is entirely in your handwriting and signed by you ([64.2-403](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-403/)). If your family can't find two such people, the will can fail.

## Probate, small estates and living trusts

**Small estates.** If the personal probate estate is worth $75,000 or less, a successor can collect it by affidavit once 60 days have passed since the death. If there is a will, it must be probated first ([64.2-601](https://law.lis.virginia.gov/vacode/title64.2/chapter6/section64.2-601/)).

**Will or living trust in Virginia?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Virginia](learn.html#how-to-make-a-living-trust-in-virginia).

**Your pets.** Virginia law lets you set up a trust for the care of your animals ([64.2-726](https://law.lis.virginia.gov/vacode/title64.2/chapter7/section64.2-726/)). Tovakin offers a [Companion Animal Trust](pet-trust.html).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- With both witnesses in the room at the same time, sign the will.
- Each witness signs while you are present.
- You acknowledge the will and your witnesses sign the affidavit in front of the notary.
- Store the original where your executor can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Virginia.

## Frequently asked questions

**Does a will have to be notarized in Virginia?** No. A notary is needed only to make the will self-proved.

**Do my witnesses have to be there at the same time?** Yes. Both must be present when you sign or acknowledge the will, and each signs in your presence.

**Is a handwritten will valid in Virginia?** Yes, if it is wholly in your handwriting and signed. Two disinterested witnesses must later confirm the handwriting.

## More Virginia guides

- [How to make a living trust in Virginia](learn.html#how-to-make-a-living-trust-in-virginia)
- [What happens if you die without a will in Virginia](learn.html#what-happens-if-you-die-without-a-will-in-virginia)
- [How to avoid probate in Virginia](learn.html#how-to-avoid-probate-in-virginia)

## Sources

- [Code of Virginia 64.2-401](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-401/): who may make a will
- [Code of Virginia 64.2-403](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-403/): signing, witnesses and handwritten wills
- [Code of Virginia 64.2-405](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-405/): witnesses with an interest
- [Code of Virginia 64.2-452](https://law.lis.virginia.gov/vacode/title64.2/chapter4/section64.2-452/): self-proved wills
- [Code of Virginia 64.2-601](https://law.lis.virginia.gov/vacode/title64.2/chapter6/section64.2-601/): small estates
- [Code of Virginia 64.2-726](https://law.lis.virginia.gov/vacode/title64.2/chapter7/section64.2-726/): trusts for animals

=== how-to-make-a-will-in-washington
title: How to make a will in Washington
place: Washington
category: State guides
date: 2026-12-11
summary: Washington will rules in plain English: two witnesses, no notary required, handwritten wills, community property, and whether a living trust makes sense.
cta: Start your Washington will free | will.html
image: learn-state-washington
alt: Tovakin guide to making a will in Washington
---
A Washington will is valid without a lawyer if you are 18 or older, of sound mind, and two witnesses sign it at your request while with you, in person or by video. No notary is needed.

## Washington will rules at a glance

| Requirement | Washington rule | Law |
|---|---|---|
| Who can make a will | Anyone of sound mind who is 18 or older | [RCW 11.12.010](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.010) |
| Signing | You sign, or someone signs for you at your direction in your presence or electronic presence | [RCW 11.12.020](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.020) |
| Witnesses | Two or more, who sign at your request in your presence or electronic presence | [RCW 11.12.020](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.020) |
| Notary | Not required to make the will valid | [RCW 11.12.020](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.020) |
| Witness affidavit | Optional sworn statement that lets the court accept the will without witness testimony | [RCW 11.20.020](https://app.leg.wa.gov/RCW/default.aspx?cite=11.20.020) |
| Handwritten will | No special rule. It still needs two witnesses | [RCW 11.12.020](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.020) |
| Gifts to a witness | Presumed improper unless two other disinterested witnesses signed. If not rebutted, the witness keeps only their no-will share | [RCW 11.12.160](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.160) |

## Who can make a will, and who can witness it

You can make a Washington will if you are of sound mind and 18 or older.

Two or more competent witnesses sign at your request while you are present. Washington also allows electronic presence: you and your witnesses can be in different places, connected by live video, and sign in counterparts ([RCW 11.12.020](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.020)).

**Pick witnesses who get nothing under your will.** If a witness receives a gift and there are not two other disinterested witnesses, the law presumes the gift came from undue influence. Unless the witness disproves that, they keep only what they would have received without a will ([RCW 11.12.160](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.160)).

## Making probate easier

Your witnesses can sign a sworn affidavit in front of a notary or another person who can give oaths, stating the facts they would tell the court. It can be written on the will or attached to it, and the court accepts it as if the witnesses had testified ([RCW 11.20.020](https://app.leg.wa.gov/RCW/default.aspx?cite=11.20.020)). Tovakin's Washington will comes with one.

## Handwritten wills in Washington

Washington has no special rule for unwitnessed handwritten wills. A handwritten will needs two witnesses like any other.

## Community property, probate and taxes

**Community property.** Washington is a [community property state](learn.html#community-property-states). Property acquired during a marriage or registered domestic partnership generally belongs half to each person, so your will controls only your half. Married couples here have one more option: a [community property agreement](learn.html#washington-community-property-agreements).

**Small estates.** If the probate estate, minus liens and not counting the surviving spouse's or partner's community share, is $100,000 or less, a successor can collect it by affidavit 40 days after the death, after giving 10 days' notice to the other successors ([RCW 11.62.010](https://app.leg.wa.gov/rcw/default.aspx?cite=11.62.010)).

**Estate tax.** Washington has its own estate tax. For deaths from July 1, 2025 on, the exclusion amount is $3,000,000 ([Washington Department of Revenue](https://dor.wa.gov/taxes-rates/other-taxes/estate-tax-tables)).

**Will or living trust in Washington?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Washington](learn.html#how-to-make-a-living-trust-in-washington).

**Your pets.** Washington law lets you set up a trust for the care of your animals ([chapter 11.118 RCW](https://app.leg.wa.gov/rcw/default.aspx?cite=11.118)). Tovakin offers a [Companion Animal Trust](pet-trust.html).

**Keeping your will current.** Ending a marriage or domestic partnership revokes gifts to the former spouse or partner, unless the will says otherwise ([RCW 11.12.051](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.051)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the witness affidavit, book a notary for the same meeting.
- Sign the will with your witnesses present, in person or by live video.
- Each witness signs at your request while you are present.
- Your witnesses sign the affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Washington.

## Frequently asked questions

**Does a will have to be notarized in Washington?** No. A notary is needed only for the optional witness affidavit.

**Can my witnesses sign by video?** Yes. Washington allows witnesses in your electronic presence, signing in counterparts.

**Is a handwritten will valid in Washington?** Only if two people witness it like any other will.

**Does Washington have an estate tax?** Yes. For deaths from July 1, 2025 on, the exclusion amount is $3,000,000.

## More Washington guides

- [How to make a living trust in Washington](learn.html#how-to-make-a-living-trust-in-washington)
- [What happens if you die without a will in Washington](learn.html#what-happens-if-you-die-without-a-will-in-washington)
- [How to avoid probate in Washington](learn.html#how-to-avoid-probate-in-washington)

## Sources

- [RCW 11.12.010](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.010): who may make a will
- [RCW 11.12.020](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.020): signing and witnesses
- [RCW 11.12.051](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.051): effect of divorce
- [RCW 11.12.160](https://app.leg.wa.gov/rcw/default.aspx?cite=11.12.160): witnesses who are beneficiaries
- [RCW 11.20.020](https://app.leg.wa.gov/RCW/default.aspx?cite=11.20.020): witness affidavits
- [RCW 11.62.010](https://app.leg.wa.gov/rcw/default.aspx?cite=11.62.010): small estates
- [Chapter 11.118 RCW](https://app.leg.wa.gov/rcw/default.aspx?cite=11.118): trusts for animals
- [Washington Department of Revenue: estate tax tables](https://dor.wa.gov/taxes-rates/other-taxes/estate-tax-tables)

=== how-to-make-a-will-in-tennessee
title: How to make a will in Tennessee
category: State guides
date: 2026-12-13
summary: Tennessee will rules in plain English: who can make one, why you tell your witnesses it's your will, when a notary helps, and how small estates work.
image: learn-state-tennessee
alt: Tovakin guide to making a will in Tennessee
cta: Start your Tennessee will free | will.html
---
A Tennessee will is valid without a lawyer if you are 18 or older, of sound mind, and you sign it in front of two witnesses who then sign in front of you and each other. Tennessee adds one step many states skip: you must tell your witnesses the document is your will.

## Tennessee will rules at a glance

| Requirement | Tennessee rule | Law |
|---|---|---|
| Who can make a will | Anyone of sound mind who is 18 or older | [Tenn. Code 32-1-102](https://law.justia.com/codes/tennessee/title-32/chapter-1/part-1/) |
| Signing | You sign, confirm a signature you already made, or have someone sign for you at your direction and in your presence | [32-1-104](https://law.justia.com/codes/tennessee/title-32/chapter-1/part-1/section-32-1-104) |
| Telling the witnesses | You must tell the witnesses the document is your will | [32-1-104](https://law.justia.com/codes/tennessee/title-32/chapter-1/part-1/section-32-1-104) |
| Witnesses | At least two, who sign in your presence and in each other's presence | [32-1-104](https://law.justia.com/codes/tennessee/title-32/chapter-1/part-1/section-32-1-104) |
| Notary | Not required for a valid will. Used only for the optional witness affidavit | [32-2-110](https://law.justia.com/codes/tennessee/2021/title-32/chapter-2/section-32-2-110/) |
| Handwritten will | No witnesses needed if your signature and all material provisions are in your handwriting. Two people must later prove the handwriting | [32-1-105](https://law.justia.com/codes/tennessee/title-32/chapter-1/part-1/section-32-1-105) |
| Gifts to a witness | Will stays valid, but the witness loses any amount above their no-will share unless two disinterested witnesses also signed | [32-1-103](https://law.justia.com/codes/tennessee/title-32/chapter-1/part-1/section-32-1-103) |

## Who can make a will, and who can witness it

You can make a Tennessee will if you are 18 or older and of sound mind. Anyone competent to testify in a Tennessee court can be a witness. Adults are the safe choice, because a court may need them to describe the signing years later.

All three of you need to be together. You tell the witnesses the document is your will, then sign while they watch. Each witness then signs while you and the other witness watch.

**Pick witnesses who get nothing under your will.** Tennessee does not throw out a will because a beneficiary witnessed it, but that witness can lose any amount above what they would have inherited without a will, unless two other disinterested witnesses also signed.

## Self-proving affidavits and notaries

Tennessee lets your witnesses sign a sworn affidavit in front of a notary or another officer who can give oaths. The affidavit states the facts they would otherwise tell the court about the signing, and it is written on the will or attached to it. If no one contests the will, the probate court can accept the affidavit instead of live testimony ([32-2-110](https://law.justia.com/codes/tennessee/2021/title-32/chapter-2/section-32-2-110/)). The easiest time to do this is at the signing itself.

**Tip:** Many banks, UPS stores and law offices have a notary on site. Call ahead and ask whether they can also provide two witnesses.

## Handwritten wills in Tennessee

Tennessee accepts a handwritten will without witnesses at the signing. Your signature and all the will's material provisions must be in your own handwriting. After your death, two people must prove to the court that the handwriting is yours, and if your family can't find two such people, the will can fail.

## Probate, small estates and living trusts

**Small estates.** If the personal property passing through probate is $50,000 or less, Tennessee offers a simpler small estate process, with or without a will ([Tenn. Code 30-4-102](https://law.justia.com/codes/tennessee/title-30/chapter-4/section-30-4-102/)). Real estate, joint property with survivorship and accounts with a named beneficiary don't count toward that limit.

**State death taxes.** Tennessee repealed its inheritance tax for deaths in 2016 and later ([Tennessee Department of Revenue](https://revenue.support.tn.gov/hc/en-us/articles/360057124512-IT-1-Inheritance-Tax-Repealed)).

**Married couples.** Tennessee is not a community property state, but its [Community Property Trust Act](https://law.justia.com/codes/tennessee/title-35/chapter-17/) lets married couples opt in through a special trust. See [community property states](learn.html#community-property-states).

**Will or living trust?** A will is simpler and costs less. A funded [living trust](living-trust.html) passes property without probate and keeps the details private. Read [how to make a living trust in Tennessee](learn.html#how-to-make-a-living-trust-in-tennessee).

**Keeping your will current.** If you both marry and have a child after you sign, your will is revoked ([Tenn. Code 32-1-201](https://law.justia.com/codes/tennessee/2021/title-32/chapter-1/part-2/section-32-1-201/)). Divorce cancels gifts to a former spouse and their role as executor or guardian unless the will says otherwise ([32-1-202](https://law.justia.com/codes/tennessee/title-32/chapter-1/part-2/section-32-1-202)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the witness affidavit, book a notary for the same meeting.
- With both witnesses in the room, tell them the document is your will.
- Sign and date the will while both witnesses watch.
- Each witness signs while you and the other witness watch.
- Your witnesses sign the affidavit in front of the notary.
- Store the original where your executor can find it, or deposit it with the probate court.

Your download comes with step-by-step [signing instructions](signing.html) for Tennessee.

## Frequently asked questions

**Does a will have to be notarized in Tennessee?** No. A notary is needed only for the optional witness affidavit.

**How many witnesses does a Tennessee will need?** At least two. They sign in your presence and in each other's presence, after you tell them the document is your will.

**Is a handwritten will valid in Tennessee?** Yes, if your signature and all material provisions are in your own handwriting. Two people must later prove the handwriting in court.

**Can I store my will with the court?** Yes. Tennessee lets you deposit your will with a probate court for safekeeping until your death (Tenn. Code 32-1-112).

## More Tennessee guides

- [How to make a living trust in Tennessee](learn.html#how-to-make-a-living-trust-in-tennessee)
- [What happens if you die without a will in Tennessee](learn.html#what-happens-if-you-die-without-a-will-in-tennessee)
- [How to avoid probate in Tennessee](learn.html#how-to-avoid-probate-in-tennessee)

## Sources

- [Tennessee Code title 32, chapter 1, part 1](https://law.justia.com/codes/tennessee/title-32/chapter-1/part-1/): sections 32-1-102 to 32-1-112
- [Tennessee Code 32-2-110](https://law.justia.com/codes/tennessee/2021/title-32/chapter-2/section-32-2-110/): witness affidavit
- [Tennessee Code 32-1-201](https://law.justia.com/codes/tennessee/2021/title-32/chapter-1/part-2/section-32-1-201/) and [32-1-202](https://law.justia.com/codes/tennessee/title-32/chapter-1/part-2/section-32-1-202): revoking a will
- [Tennessee Code 30-4-102](https://law.justia.com/codes/tennessee/title-30/chapter-4/section-30-4-102/): small estates
- [Tennessee Department of Revenue: inheritance tax repealed](https://revenue.support.tn.gov/hc/en-us/articles/360057124512-IT-1-Inheritance-Tax-Repealed)

=== how-to-make-a-will-in-maryland
title: How to make a will in Maryland
category: State guides
date: 2026-12-13
summary: Maryland will rules in plain English: witness rules, why Maryland uses an attestation clause instead of a notary, and remote witnessing.
image: learn-state-maryland
alt: Tovakin guide to making a will in Maryland
cta: Start your Maryland will free | will.html
---
A Maryland will is valid without a lawyer if you are 18 or older, legally competent, and you sign it in front of two credible witnesses who also sign. Maryland does not use a notarized self-proving affidavit. Instead, an attestation clause signed by your witnesses does that job.

## Maryland will rules at a glance

| Requirement | Maryland rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older who is legally competent | [Est. & Trusts 4-102](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=4-102) |
| Signing | You sign, or someone signs for you in your physical presence and at your express direction | [4-102](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=4-102) |
| Witnesses | Two or more credible witnesses who sign in your presence | [4-102](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=4-102) |
| Notary | Not required. Maryland has no notarized self-proving affidavit | [5-303](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=5-303) |
| Proving the signing | An attestation clause signed by the witnesses lets the register of wills presume the will was properly signed | [5-303](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=5-303) |
| Handwritten will | Valid without witnesses only for members of the armed services who sign outside the U.S. | [4-103](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=4-103) |
| Remote witnessing | Allowed through a certified will process with strict steps | [4-102](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=4-102) |

## Who can make a will, and who can witness it

You can make a Maryland will if you are 18 or older and legally competent. You sign it yourself, or someone signs for you while you are physically present and at your express direction.

At least two credible witnesses must sign the will in your presence. **Pick witnesses who get nothing under your will.** Maryland's signing statute does not list a separate beneficiary rule, but witnesses who receive nothing make the will harder to challenge.

## Attestation clauses instead of self-proving affidavits

Many states let you add a notarized self-proving affidavit. Maryland does not have one, and a notary is not needed to sign a Maryland will.

Maryland gets the same result another way. If your will looks properly signed and includes an **attestation clause**, a short statement your witnesses sign confirming how the will was signed, the register of wills presumes it was signed correctly ([Est. & Trusts 5-303](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=5-303)). Your family usually does not need to find the witnesses. Without a clause, the register can rely on a sworn statement from someone who saw the signing.

**Tip:** Make sure both witnesses sign directly under the attestation clause on the same day you sign.

## Handwritten and remote wills

**Handwritten wills.** Maryland accepts an unwitnessed handwritten will only from a member of the U.S. armed services who signs it outside the United States. It becomes void one year after discharge, unless the person dies first or lacks capacity then ([4-103](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=4-103)). Everyone else needs two witnesses.

**Remote witnessing.** Maryland allows witnesses to join by video if the will follows its certified will process, with either a supervising attorney or a notary-acknowledged certification by the will-maker ([4-102](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=4-102)). Most people sign in person.

## Probate, small estates and taxes

**Small estates.** If the property subject to probate in Maryland is worth $50,000 or less, the estate can use a simpler small estate process. The limit is $100,000 when the surviving spouse is the only heir or beneficiary ([5-601](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=5-601)).

**Inheritance tax.** Maryland charges a 10% inheritance tax on property left to people outside the close family, such as nieces, nephews, cousins and friends. Spouses, children, grandchildren, parents, siblings and stepchildren are exempt ([Maryland Register of Wills](https://registers.maryland.gov/main/taxes.html)). Maryland also has a separate estate tax for larger estates.

**Will or living trust?** A will is simpler and costs less. A funded [living trust](living-trust.html) passes property without probate and keeps the details private. Read [how to make a living trust in Maryland](learn.html#how-to-make-a-living-trust-in-maryland).

**Keeping your will current.** If you marry and then have, adopt or legitimate a child after signing, Maryland law revokes the will. Divorce or annulment revokes the parts that benefit your former spouse ([4-105](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=4-105)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- Sign and date the will while both witnesses watch.
- Each witness signs in your presence, directly under the attestation clause.
- Keep the pages together and store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Maryland.

## Frequently asked questions

**Does a will have to be notarized in Maryland?** No. An attestation clause signed by your witnesses lets the register of wills presume the will was properly signed.

**How many witnesses does a Maryland will need?** At least two credible witnesses, who sign in your presence.

**Is a handwritten will valid in Maryland?** Only for members of the U.S. armed services who sign it outside the United States, and it expires one year after discharge.

**Can my witnesses join by video?** Yes, through Maryland's certified will process. Signing in person is simpler.

## More Maryland guides

- [How to make a living trust in Maryland](learn.html#how-to-make-a-living-trust-in-maryland)
- [What happens if you die without a will in Maryland](learn.html#what-happens-if-you-die-without-a-will-in-maryland)
- [How to avoid probate in Maryland](learn.html#how-to-avoid-probate-in-maryland)

## Sources

- [Maryland Estates and Trusts 4-102](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=4-102): who may make a will and how it is signed
- [Maryland Estates and Trusts 4-103](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=4-103): handwritten wills by members of the armed services
- [Maryland Estates and Trusts 4-105](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=4-105): revoking a will
- [Maryland Estates and Trusts 5-303](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=5-303): presumption of proper signing
- [Maryland Estates and Trusts 5-601](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=5-601): small estates
- [Maryland Register of Wills: inheritance tax](https://registers.maryland.gov/main/taxes.html)

=== how-to-make-a-will-in-massachusetts
title: How to make a will in Massachusetts
category: State guides
date: 2026-12-13
summary: Massachusetts will rules in plain English: witnesses, the optional self-proving affidavit, personal property lists, and the state estate tax.
image: learn-state-massachusetts
alt: Tovakin guide to making a will in Massachusetts
cta: Start your Massachusetts will free | will.html
---
A Massachusetts will is valid without a lawyer if you are 18 or older, of sound mind, and two witnesses each see you sign or acknowledge the will and then sign it. Adding a notarized self-proving affidavit lets a court accept the will without your witnesses.

## Massachusetts will rules at a glance

| Requirement | Massachusetts rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older who is of sound mind | [M.G.L. c.190B 2-501](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-501) |
| Signing | You sign, or someone signs your name in your conscious presence and at your direction | [2-502](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-502) |
| Witnesses | At least two, each of whom saw you sign or saw you acknowledge your signature or the will | [2-502](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-502) |
| Notary | Not required for a valid will. Used only for the optional self-proving affidavit | [2-504](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-504) |
| Handwritten will | No special rule. A handwritten will needs two witnesses like any other | [2-502](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-502) |
| Gifts to a witness | Void unless two other witnesses who receive nothing also signed, or the witness shows no fraud or undue influence | [2-505](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-505) |

## Who can make a will, and who can witness it

You can make a Massachusetts will if you are 18 or older and of sound mind. You sign it yourself, or someone signs your name in your conscious presence and at your direction.

At least two witnesses must each either watch you sign, or hear you acknowledge your signature or the will. They do not have to sign in front of each other. Each one then signs the will as a witness.

**Pick witnesses who get nothing under your will.** A beneficiary can witness and the will stays valid, but a gift to that witness or their spouse is void unless two other witnesses who receive nothing also signed, or the witness proves the gift was not the result of fraud or undue influence ([2-505](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-505)).

## Self-proving affidavits and notaries

A self-proving affidavit lets a Massachusetts court admit your will without testimony from your witnesses. It is optional.

At the signing, you acknowledge the will and each witness signs a sworn affidavit in front of a notary or another officer who can give oaths. The officer signs a certificate under official seal. You can also make an already-signed will self-proved later by attaching the same affidavit ([2-504](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-504)). The affidavit matters most if someone starts a formal court case over the estate.

**Tip:** Many banks, UPS stores and law offices have a notary on site. Ask whether they can also provide two witnesses so everything happens in one visit.

## Handwritten wills and personal property lists

Massachusetts has no special rule for unwitnessed handwritten wills. A handwritten will must be signed and witnessed by two people, just like a typed one.

Your will can point to a **separate signed list** that says who gets tangible personal property, such as jewelry, furniture or keepsakes. The list cannot cover money. You can write or change it before or after you sign the will, as long as you sign it and describe the items and people clearly ([2-513](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-513)).

## Probate, small estates and estate tax

**Small estates.** If the estate is only personal property worth $25,000 or less, not counting one car, a family member can use voluntary administration once 30 days have passed since the death. It works with or without a will ([Massachusetts Probate and Family Court](https://www.mass.gov/info-details/mupc-estate-administration-procedural-guide-voluntary-administration)).

**Estate tax.** Massachusetts has its own estate tax. For deaths in 2023 and later, an estate must file if the gross estate plus certain lifetime gifts is more than $2,000,000 ([Massachusetts Department of Revenue](https://www.mass.gov/info-details/massachusetts-estate-tax-guide)).

**Will or living trust?** A will is simpler and costs less. A funded [living trust](living-trust.html) passes property without probate and keeps the details private. Read [how to make a living trust in Massachusetts](learn.html#how-to-make-a-living-trust-in-massachusetts).

**Keeping your will current.** Divorce or annulment cancels gifts to your former spouse and their relatives, and removes them as executor or guardian, unless your will says otherwise ([2-804](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-804)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign in front of your witnesses, or tell each of them the signature and the will are yours.
- Each witness signs the will as a witness.
- You acknowledge the will and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Massachusetts.

## Frequently asked questions

**Does a will have to be notarized in Massachusetts?** No. A notary is needed only for the optional self-proving affidavit.

**How many witnesses does a Massachusetts will need?** At least two. Each must see you sign or hear you acknowledge your signature or the will.

**Is a handwritten will valid in Massachusetts?** Only if two people witness it like any other will.

**Can I leave personal items with a separate list?** Yes. Your will can refer to a signed list of tangible personal property. The list cannot cover money.

## More Massachusetts guides

- [How to make a living trust in Massachusetts](learn.html#how-to-make-a-living-trust-in-massachusetts)
- [What happens if you die without a will in Massachusetts](learn.html#what-happens-if-you-die-without-a-will-in-massachusetts)
- [How to avoid probate in Massachusetts](learn.html#how-to-avoid-probate-in-massachusetts)

## Sources

- [M.G.L. c.190B 2-501](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-501): who may make a will
- [M.G.L. c.190B 2-502](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-502): signing and witnesses
- [M.G.L. c.190B 2-504](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-504): self-proved wills
- [M.G.L. c.190B 2-505](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-505): who may witness
- [M.G.L. c.190B 2-513](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-513): separate list of personal property
- [M.G.L. c.190B 2-804](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-804): effect of divorce
- [Massachusetts Probate and Family Court: voluntary administration](https://www.mass.gov/info-details/mupc-estate-administration-procedural-guide-voluntary-administration)
- [Massachusetts Department of Revenue: estate tax guide](https://www.mass.gov/info-details/massachusetts-estate-tax-guide)

=== how-to-make-a-will-in-indiana
title: How to make a will in Indiana
category: State guides
date: 2026-12-13
summary: Indiana will rules in plain English: telling your witnesses, the self-proving clause that needs no notary, and small estate affidavits.
image: learn-state-indiana
alt: Tovakin guide to making a will in Indiana
cta: Start your Indiana will free | will.html
---
An Indiana will is valid without a lawyer if you are 18 or older and of sound mind, you tell two witnesses the document is your will, and you all sign in front of each other. Indiana's self-proving clause is signed under penalty of perjury, and the statute does not require a notary for it.

## Indiana will rules at a glance

| Requirement | Indiana rule | Law |
|---|---|---|
| Who can make a will | Anyone of sound mind who is 18 or older, or younger if serving in the armed forces or merchant marine | [Ind. Code 29-1-5-1](https://law.justia.com/codes/indiana/title-29/article-1/chapter-5/section-29-1-5-1/) |
| Telling the witnesses | You must signify to the witnesses that the document is your will | [29-1-5-3](https://law.justia.com/codes/indiana/title-29/article-1/chapter-5/section-29-1-5-3/) |
| Signing | You sign, acknowledge a signature you already made, or have someone sign for you in your presence | [29-1-5-3](https://law.justia.com/codes/indiana/title-29/article-1/chapter-5/section-29-1-5-3/) |
| Witnesses | At least two, who sign in your presence and in each other's presence | [29-1-5-3](https://law.justia.com/codes/indiana/title-29/article-1/chapter-5/section-29-1-5-3/) |
| Self-proving clause | Optional. You and your witnesses sign it under penalty of perjury | [29-1-5-3.1](https://law.justia.com/codes/indiana/title-29/article-1/chapter-5/section-29-1-5-3-1/) |
| Handwritten will | No special rule. It needs two witnesses like any other will | [29-1-5-3](https://law.justia.com/codes/indiana/title-29/article-1/chapter-5/section-29-1-5-3/) |
| Gifts to a witness | Can be void for that witness, who still keeps up to their no-will share | [29-1-5-2](https://law.justia.com/codes/indiana/title-29/article-1/chapter-5/section-29-1-5-2/) |

## Who can make a will, and who can witness it

You can make an Indiana will if you are of sound mind and 18 or older. Members of the armed forces or the merchant marine can make one at a younger age.

All three of you need to be together. You tell the two witnesses the document is your will, then sign it, or confirm a signature you already made, while they are present. The witnesses then sign in front of you and each other.

**Pick witnesses who get nothing under your will.** If a witness inherits under the will and their testimony is needed to prove it, the gift to them can be void. They keep only up to what they would have received without a will. Being named executor or trustee does not count as inheriting ([29-1-5-2](https://law.justia.com/codes/indiana/title-29/article-1/chapter-5/section-29-1-5-2/)).

## The self-proving clause

Indiana lets you add a **self-proving clause** so the will is treated as properly signed without anyone having to testify about the signing.

You and at least two witnesses sign the clause, confirming the facts of the signing. The statements are made under penalty of perjury, and Indiana's statute does not call for a notary ([29-1-5-3.1](https://law.justia.com/codes/indiana/title-29/article-1/chapter-5/section-29-1-5-3-1/)). If you sign the clause at the same time as the will, no other signatures are needed. A will with only a regular attestation clause can be made self-proving later by attaching a self-proving clause signed by you and your witnesses.

**Tip:** Sign the self-proving clause at the same sitting as the will, while everyone is in one room.

## Handwritten wills in Indiana

Indiana has no special rule for unwitnessed handwritten wills. Every will other than a narrow oral-will exception must be in writing and signed by you and two witnesses. A handwritten will follows the same signing steps as a typed one.

## Probate and small estates

**Small estates.** For deaths after June 30, 2022, heirs can collect property with a small estate affidavit if the probate estate, minus liens and reasonable funeral costs, is $100,000 or less. They must wait 45 days after the death, or 5 days for a vehicle or watercraft title ([29-1-8-1](https://law.justia.com/codes/indiana/title-29/article-1/chapter-8/section-29-1-8-1)).

**Will or living trust?** A will is simpler and costs less. A funded [living trust](living-trust.html) passes property without probate and keeps the details private. Read [how to make a living trust in Indiana](learn.html#how-to-make-a-living-trust-in-indiana).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- With both witnesses in the room, tell them the document is your will.
- Sign the will while both witnesses watch.
- Each witness signs while you and the other witness watch.
- You and your witnesses sign the self-proving clause at the same sitting.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Indiana.

## Frequently asked questions

**Does a will have to be notarized in Indiana?** No. Indiana's self-proving clause is signed by you and your witnesses under penalty of perjury, and the statute does not require a notary.

**How many witnesses does an Indiana will need?** At least two. They sign in your presence and in each other's presence, after you tell them the document is your will.

**Is a handwritten will valid in Indiana?** Only if it is signed by you and two witnesses like any other will.

## More Indiana guides

- [How to make a living trust in Indiana](learn.html#how-to-make-a-living-trust-in-indiana)
- [What happens if you die without a will in Indiana](learn.html#what-happens-if-you-die-without-a-will-in-indiana)
- [How to avoid probate in Indiana](learn.html#how-to-avoid-probate-in-indiana)

## Sources

- [Indiana Code 29-1-5-1](https://law.justia.com/codes/indiana/title-29/article-1/chapter-5/section-29-1-5-1/): who may make a will
- [Indiana Code 29-1-5-2](https://law.justia.com/codes/indiana/title-29/article-1/chapter-5/section-29-1-5-2/): writing and witnesses
- [Indiana Code 29-1-5-3](https://law.justia.com/codes/indiana/title-29/article-1/chapter-5/section-29-1-5-3/): signing requirements
- [Indiana Code 29-1-5-3.1](https://law.justia.com/codes/indiana/title-29/article-1/chapter-5/section-29-1-5-3-1/): self-proving clause
- [Indiana Code 29-1-8-1](https://law.justia.com/codes/indiana/title-29/article-1/chapter-8/section-29-1-8-1): small estate affidavit

=== how-to-make-a-will-in-wisconsin
title: How to make a will in Wisconsin
category: State guides
date: 2026-12-13
summary: Wisconsin will rules in plain English: witnesses, the optional notarized affidavit, marital property, and small estates.
image: learn-state-wisconsin
alt: Tovakin guide to making a will in Wisconsin
cta: Start your Wisconsin will free | will.html
---
A Wisconsin will is valid without a lawyer if you are 18 or older, of sound mind, and two witnesses each see you sign or acknowledge the will and then sign it. An optional notarized affidavit lets an uncontested will be admitted to probate without witness testimony.

## Wisconsin will rules at a glance

| Requirement | Wisconsin rule | Law |
|---|---|---|
| Who can make a will | Anyone of sound mind who is 18 or older | [Wis. Stat. 853.01](https://docs.legis.wisconsin.gov/statutes/statutes/853/01) |
| Signing | You sign, or someone signs for you in your conscious presence at your direction | [853.03](https://docs.legis.wisconsin.gov/statutes/statutes/853/03) |
| Witnesses | At least two, each of whom saw you sign or acknowledge the will, signing within a reasonable time | [853.03](https://docs.legis.wisconsin.gov/statutes/statutes/853/03) |
| Notary | Not required. Used only for the optional affidavit | [853.04](https://docs.legis.wisconsin.gov/statutes/statutes/853/04) |
| Handwritten will | No special rule. It needs two witnesses like any other will | [853.03](https://docs.legis.wisconsin.gov/statutes/statutes/853/03) |
| Gifts to a witness | Limited to their no-will share unless two disinterested witnesses also signed | [853.07](https://docs.legis.wisconsin.gov/statutes/statutes/853/07) |

## Who can make a will, and who can witness it

You can make a Wisconsin will if you are of sound mind and 18 or older.

At least two witnesses must each see you sign, or see you acknowledge your signature or the will. Each witness signs within a reasonable time afterward, and the two do not have to be there at the same moment.

**Pick witnesses who get nothing under your will.** A beneficiary can witness and the will stays valid, but their gift is cut down to what they would have received without a will, unless two other disinterested witnesses also signed or there is enough evidence you intended the full gift ([853.07](https://docs.legis.wisconsin.gov/statutes/statutes/853/07)).

## The optional self-proving affidavit

Wisconsin offers an optional affidavit that works like a self-proving affidavit in other states. You and your witnesses swear to the facts of the signing in front of a notary or another officer who can give oaths. You state that you signed willingly, are 18 or older, and are of sound mind, and your witnesses confirm what they saw ([853.04](https://docs.legis.wisconsin.gov/statutes/statutes/853/04)).

You can do this at the signing or any time afterward by attaching the affidavit to the will. In an uncontested probate, a will with this affidavit, or with a proper attestation clause, can be admitted without any witness testimony ([856.15](https://docs.legis.wisconsin.gov/statutes/statutes/856/15)).

**Tip:** Doing the affidavit at the signing is easiest. Many banks and UPS stores have a notary on site.

## Handwritten and remote wills

**Handwritten wills.** Wisconsin has no special rule for unwitnessed handwritten wills. A handwritten will needs two witnesses like any other.

**Remote witnessing.** Wisconsin allows witnessing by live video only under a detailed process supervised by a Wisconsin-licensed attorney, with everyone physically in Wisconsin ([853.03](https://docs.legis.wisconsin.gov/statutes/statutes/853/03)). Most people sign in person.

## Marital property, probate and small estates

**Marital property.** Wisconsin is a marital property state, its version of [community property](learn.html#community-property-states). Property acquired during the marriage generally belongs half to each spouse, so your will controls only your half.

**Small estates.** If the property subject to probate in Wisconsin is worth $50,000 or less, heirs and certain others can collect it with a transfer by affidavit instead of a full probate ([867.03](https://docs.legis.wisconsin.gov/statutes/statutes/867/03)).

**Will or living trust?** A will is simpler and costs less. A funded [living trust](living-trust.html) passes property without probate and keeps the details private. Read [how to make a living trust in Wisconsin](learn.html#how-to-make-a-living-trust-in-wisconsin).

**Keeping your will current.** Divorce or annulment revokes gifts to your former spouse and their relatives, and removes them as executor or trustee, unless your will or a court order says otherwise ([854.15](https://docs.legis.wisconsin.gov/statutes/statutes/854/15)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the optional affidavit, book a notary for the same meeting.
- Sign in front of your witnesses, or tell each of them the signature and the will are yours.
- Each witness signs the will soon afterward.
- You and your witnesses sign the affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Wisconsin.

## Frequently asked questions

**Does a will have to be notarized in Wisconsin?** No. A notary is needed only for the optional affidavit, which lets an uncontested will be admitted without witness testimony.

**How many witnesses does a Wisconsin will need?** At least two. Each must see you sign or acknowledge the will and sign within a reasonable time.

**Does marital property affect my will?** Yes. Property acquired during the marriage generally belongs half to each spouse, so your will controls only your half.

## More Wisconsin guides

- [How to make a living trust in Wisconsin](learn.html#how-to-make-a-living-trust-in-wisconsin)
- [What happens if you die without a will in Wisconsin](learn.html#what-happens-if-you-die-without-a-will-in-wisconsin)
- [How to avoid probate in Wisconsin](learn.html#how-to-avoid-probate-in-wisconsin)

## Sources

- [Wisconsin Statutes 853.01](https://docs.legis.wisconsin.gov/statutes/statutes/853/01): who may make a will
- [Wisconsin Statutes 853.03](https://docs.legis.wisconsin.gov/statutes/statutes/853/03): signing and witnesses
- [Wisconsin Statutes 853.04](https://docs.legis.wisconsin.gov/statutes/statutes/853/04): optional affidavit
- [Wisconsin Statutes 853.07](https://docs.legis.wisconsin.gov/statutes/statutes/853/07): witnesses
- [Wisconsin Statutes 854.15](https://docs.legis.wisconsin.gov/statutes/statutes/854/15): effect of divorce
- [Wisconsin Statutes 856.15](https://docs.legis.wisconsin.gov/statutes/statutes/856/15): proving an uncontested will
- [Wisconsin Statutes 867.03](https://docs.legis.wisconsin.gov/statutes/statutes/867/03): transfer by affidavit

=== how-to-make-a-will-in-south-carolina
title: How to make a will in South Carolina
category: State guides
date: 2026-12-13
summary: South Carolina will rules in plain English: witnesses, the optional self-proving affidavit, personal property lists, and small estates.
image: learn-state-south-carolina
alt: Tovakin guide to making a will in South Carolina
cta: Start your South Carolina will free | will.html
---
A South Carolina will is valid without a lawyer if you are an adult of sound mind and two witnesses each see you sign or acknowledge the will and then sign it. An optional notarized self-proving affidavit makes probate easier.

## South Carolina will rules at a glance

| Requirement | South Carolina rule | Law |
|---|---|---|
| Who can make a will | Anyone of sound mind who is not a minor | [S.C. Code 62-2-501](https://www.scstatehouse.gov/code/t62c002.php) |
| Signing | You sign, or someone signs your name in your presence and at your direction | [62-2-502](https://www.scstatehouse.gov/code/t62c002.php) |
| Witnesses | At least two, each of whom saw you sign or acknowledge your signature or the will | [62-2-502](https://www.scstatehouse.gov/code/t62c002.php) |
| Notary | Not required for a valid will. Used only for the optional self-proving affidavit | [62-2-503](https://www.scstatehouse.gov/code/t62c002.php) |
| Handwritten will | No special rule. It needs two witnesses like any other will | [62-2-502](https://www.scstatehouse.gov/code/t62c002.php) |
| Gifts to a witness | Valid if two other disinterested witnesses signed. Otherwise cut back to what the witness would get if the will failed | [62-2-504](https://www.scstatehouse.gov/code/t62c002.php) |

## Who can make a will, and who can witness it

You can make a South Carolina will if you are of sound mind and not a minor. The state's self-proving forms describe the will-maker as 18 or older, or married or emancipated if younger.

At least two witnesses must each see you sign, or see you acknowledge your signature or the will, and then sign it themselves.

**Pick witnesses who get nothing under your will.** A beneficiary can still witness. Their gift stands if two other disinterested witnesses also signed. If not, the gift is cut back to what they would have received if the will failed ([62-2-504](https://www.scstatehouse.gov/code/t62c002.php)).

## Self-proving affidavits and notaries

A self-proving affidavit makes it easier to probate your will in South Carolina. It is optional.

You acknowledge the will and at least one witness signs a sworn affidavit, all in front of a notary or another officer who can give oaths. The officer signs a certificate under official seal, and South Carolina's code includes the forms to use ([62-2-503](https://www.scstatehouse.gov/code/t62c002.php)). You can do this at the signing or later by attaching the affidavit to the will. If one of your witnesses is a notary, that witness can notarize the other witness's signature.

**Tip:** Do the affidavit at the signing, while you and your witnesses are together.

## Handwritten wills and personal property lists

South Carolina has no special rule for unwitnessed handwritten wills. A handwritten will needs two witnesses like any other.

Your will can refer to a separate handwritten or signed list that says who gets certain tangible personal property, such as jewelry or furniture. The list cannot cover money or business property ([62-2-512](https://www.scstatehouse.gov/code/t62c002.php)).

## Probate and small estates

**Small estates.** If the entire probate estate, minus liens, is $45,000 or less, a successor can collect personal property by affidavit once 30 days have passed since the death. The limit was raised from $25,000 in 2025, and the process works with or without a will ([62-3-1201](https://www.scstatehouse.gov/code/t62c003.php)).

**Will or living trust?** A will is simpler and costs less. A funded [living trust](living-trust.html) passes property without probate and keeps the details private. Read [how to make a living trust in South Carolina](learn.html#how-to-make-a-living-trust-in-south-carolina).

**Keeping your will current.** Divorce or annulment revokes gifts to your former spouse and removes them as executor or trustee, unless your will or a court order says otherwise ([62-2-507](https://www.scstatehouse.gov/code/t62c002.php)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign in front of your witnesses, or tell each of them the signature and the will are yours.
- Each witness signs the will.
- You acknowledge the will and at least one witness signs the self-proving affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for South Carolina.

## Frequently asked questions

**Does a will have to be notarized in South Carolina?** No. A notary is needed only for the optional self-proving affidavit.

**How many witnesses does a South Carolina will need?** At least two. Each must see you sign or acknowledge your signature or the will.

**Can I leave personal items with a separate list?** Yes. Your will can refer to a handwritten or signed list of tangible personal property, but not money or business property.

## More South Carolina guides

- [How to make a living trust in South Carolina](learn.html#how-to-make-a-living-trust-in-south-carolina)
- [What happens if you die without a will in South Carolina](learn.html#what-happens-if-you-die-without-a-will-in-south-carolina)
- [How to avoid probate in South Carolina](learn.html#how-to-avoid-probate-in-south-carolina)

## Sources

- [South Carolina Code title 62, chapter 2](https://www.scstatehouse.gov/code/t62c002.php): wills, sections 62-2-501 to 62-2-512
- [South Carolina Code title 62, chapter 3](https://www.scstatehouse.gov/code/t62c003.php): small estates, section 62-3-1201

=== how-to-make-a-will-in-oklahoma
title: How to make a will in Oklahoma
category: State guides
date: 2026-12-13
summary: Oklahoma will rules in plain English: signing at the end, telling your witnesses, handwritten wills, self-proving options and small estate affidavits.
image: learn-state-oklahoma
alt: Tovakin guide to making a will in Oklahoma
cta: Start your Oklahoma will free | will.html
---
An Oklahoma will is valid without a lawyer if you are over 18 and of sound mind, you sign it at the end in front of two witnesses, you tell them it is your will, and they sign at the end at your request. Oklahoma also accepts a will written entirely in your own hand, with no witnesses.

## Oklahoma will rules at a glance

| Requirement | Oklahoma rule | Law |
|---|---|---|
| Who can make a will | Anyone over 18 and of sound mind | [84 O.S. 41](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf) |
| Where you sign | At the end of the will, or someone signs for you in your presence at your direction | [84 O.S. 55](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf) |
| Telling the witnesses | When you sign or acknowledge, you declare to the witnesses that the document is your will | [84 O.S. 55](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf) |
| Witnesses | Two, who each sign at the end, at your request and in your presence, and write where they live | [84 O.S. 55, 56](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf) |
| Self-proving | Optional. Before a notary, or by declarations signed under penalty of perjury | [84 O.S. 55](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf) |
| Handwritten will | Valid without witnesses if entirely written, dated and signed in your own hand | [84 O.S. 54](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf) |
| Gifts to a witness | Void unless two other witnesses signed. The witness keeps up to their no-will share | [84 O.S. 143, 144](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf) |

## Who can make a will, and who can witness it

You can make an Oklahoma will if you are over 18 and of sound mind. Being under a guardianship or conservatorship does not stop you, but in that case you sign and acknowledge the will before a district court judge.

Sign at the end of the will while your two witnesses watch, or tell them the signature already there is yours. At the same time, tell them the document is your will. Each witness then signs at the end, at your request and in your presence, and writes their place of residence next to their name. A missing address does not make the will invalid.

**Pick witnesses who get nothing under your will.** A gift to a witness is void unless two other competent witnesses also signed. The witness still keeps up to what they would have received without a will ([84 O.S. 143 and 144](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf)).

## What "self-proved" means

A self-proved will is admitted to probate without anyone testifying about the signing, unless someone contests it. Oklahoma gives you two ways to do it, at the signing or later while you and your witnesses are living ([84 O.S. 55](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf)):

- **With a notary:** you acknowledge the will and your witnesses sign affidavits in front of an officer who can take acknowledgments and give oaths, using the form in the statute.
- **Without a notary:** you and your witnesses sign written declarations, in substantially the statute's form, under penalty of perjury.

**Tip:** Complete the self-proving step at the same sitting as the will, while everyone is in one room.

## Handwritten wills in Oklahoma

Oklahoma accepts a holographic will that is entirely written, dated and signed in your own handwriting. It needs no witnesses and no other formalities ([84 O.S. 54](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf)). Any printed or typed words can cause problems, and handwritten wills often leave out key details, so a typed, witnessed will is easier for your family to use.

## Probate and small estates

**Small estates.** If the Oklahoma property passing by will or without a will is worth $50,000 or less after liens, a successor can collect it with an affidavit once 10 days have passed since the death, as long as no probate case is pending ([58 O.S. 393](https://oklegislature.gov/OK_Statutes/CompleteTitles/os58.pdf)).

**Will or living trust in Oklahoma?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Oklahoma](learn.html#how-to-make-a-living-trust-in-oklahoma).

**Keeping your will current.** Divorce or annulment revokes gifts to a former spouse, who is treated as having died before you, unless you remarry them or sign a new will afterward ([84 O.S. 114](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- Tell both witnesses the document is your will.
- Sign at the end of the will while they watch.
- Each witness signs at the end and writes their city and state.
- Complete the self-proving step, in front of a notary or with signed declarations.
- Store the original where your executor can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Oklahoma.

## Frequently asked questions

**Does a will have to be notarized in Oklahoma?** No. A notary is one way to make the will self-proved, and signed declarations under penalty of perjury are the other.

**How many witnesses does an Oklahoma will need?** Two, who sign at the end at your request and in your presence.

**Is a handwritten will valid in Oklahoma?** Yes, if it is entirely written, dated and signed in your own hand.

## More Oklahoma guides

- [How to make a living trust in Oklahoma](learn.html#how-to-make-a-living-trust-in-oklahoma)
- [What happens if you die without a will in Oklahoma](learn.html#what-happens-if-you-die-without-a-will-in-oklahoma)
- [How to avoid probate in Oklahoma](learn.html#how-to-avoid-probate-in-oklahoma)

## Sources

- [Oklahoma Statutes Title 84](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf): wills, sections 41 (who may make a will), 54 (handwritten wills), 55 and 56 (signing, witnesses and self-proving), 114 (divorce), 143 and 144 (witnesses who are beneficiaries)
- [Oklahoma Statutes Title 58](https://oklegislature.gov/OK_Statutes/CompleteTitles/os58.pdf): probate, section 393 (small estate affidavit)

=== how-to-make-a-will-in-oregon
title: How to make a will in Oregon
category: State guides
date: 2026-12-13
summary: Oregon will rules in plain English: two witnesses, no handwritten-will exception, witness affidavits, small estates and Oregon's estate tax.
image: learn-state-oregon
alt: Tovakin guide to making a will in Oregon
cta: Start your Oregon will free | will.html
---
An Oregon will is valid without a lawyer if you are 18 or older (or married or emancipated) and of sound mind, and two witnesses see you sign or acknowledge it and then sign it themselves. Oregon has no handwritten-will exception and its own estate tax, so both are worth knowing about.

## Oregon will rules at a glance

| Requirement | Oregon rule | Law |
|---|---|---|
| Who can make a will | Anyone of sound mind who is 18 or older, or who has been married or emancipated | [ORS 112.225](https://www.oregonlegislature.gov/bills_laws/ors/ors112.html) |
| Signing | You sign, someone signs at your direction, or you acknowledge your signature, in the witnesses' presence | [ORS 112.235](https://www.oregonlegislature.gov/bills_laws/ors/ors112.html) |
| Witnesses | At least two, who see the signing or acknowledgment and sign within a reasonable time | [ORS 112.235](https://www.oregonlegislature.gov/bills_laws/ors/ors112.html) |
| Paper only | An electronic record does not count as a writing for a will | [ORS 112.235](https://www.oregonlegislature.gov/bills_laws/ors/ors112.html) |
| Witness affidavit | Optional. Lets the court accept the will without the witnesses appearing | [ORS 113.055](https://www.oregonlegislature.gov/bills_laws/ors/ors113.html) |
| Handwritten will | No special rule. It still needs two witnesses | [ORS 112.235](https://www.oregonlegislature.gov/bills_laws/ors/ors112.html) |
| Gifts to a witness | An interested witness does not make the will invalid | [ORS 112.245](https://www.oregonlegislature.gov/bills_laws/ors/ors112.html) |

## Who can make a will, and who can witness it

You can make an Oregon will if you are of sound mind and at least 18, or younger if you have been married or emancipated.

At least two witnesses must see you sign the will, or hear you acknowledge a signature you already made. Each witness then signs within a reasonable time. Oregon wills must be on paper: the statute says an electronic record does not count.

**Pick witnesses who get nothing under your will.** Oregon does not void a will because a witness inherits under it, but witnesses who receive nothing make the will harder to challenge.

## Making probate easier

Oregon does not use the word "self-proved," but it has the same idea. An attesting witness can sign an affidavit, at the signing or later, and attach it to the will. The court accepts it as evidence with the same weight as live testimony. An interested person can still ask, within a set time after notice, for the witness to appear ([ORS 113.055](https://www.oregonlegislature.gov/bills_laws/ors/ors113.html)).

**Tip:** Have your witnesses sign their affidavits at the same sitting as the will, in front of a notary.

## Handwritten wills in Oregon

Oregon has no special rule for unwitnessed handwritten wills, so a handwritten will needs two witnesses like any other. If a will was not signed correctly, a court can still treat it as valid if there is clear and convincing evidence that you meant it to be your will ([ORS 112.238](https://www.oregonlegislature.gov/bills_laws/ors/ors112.html)). That takes a court proceeding, so it is far better to sign properly.

## Probate, small estates and estate tax

**Small estates.** A successor can file a small estate affidavit 30 days after the death if the estate's personal property is worth $75,000 or less and its real property is worth $200,000 or less ([ORS 114.515](https://www.oregonlegislature.gov/bills_laws/ors/ors114.html)).

**Estate tax.** Oregon has its own estate tax. An estate worth $1 million or more must file an Oregon return ([Oregon Department of Revenue](https://www.oregon.gov/dor/programs/individuals/pages/estate.aspx)).

**Will or living trust in Oregon?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Oregon](learn.html#how-to-make-a-living-trust-in-oregon).

**Keeping your will current.** Divorce or annulment revokes gifts to a former spouse and their appointment as personal representative, unless the will shows you meant otherwise ([ORS 112.315](https://www.oregonlegislature.gov/bills_laws/ors/ors112.html)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want witness affidavits, book a notary for the same meeting.
- Sign the will in front of both witnesses.
- Each witness signs the will.
- Your witnesses sign their affidavits in front of the notary.
- Store the original paper will where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Oregon.

## Frequently asked questions

**Does a will have to be notarized in Oregon?** No. A notary is used only for the optional witness affidavits.

**How many witnesses does an Oregon will need?** At least two, who see you sign or acknowledge the will.

**Is a handwritten will valid in Oregon?** Only if two people witness it like any other will.

**Does Oregon have an estate tax?** Yes. Estates of $1 million or more must file an Oregon estate tax return.

## More Oregon guides

- [How to make a living trust in Oregon](learn.html#how-to-make-a-living-trust-in-oregon)
- [What happens if you die without a will in Oregon](learn.html#what-happens-if-you-die-without-a-will-in-oregon)
- [How to avoid probate in Oregon](learn.html#how-to-avoid-probate-in-oregon)

## Sources

- [ORS chapter 112](https://www.oregonlegislature.gov/bills_laws/ors/ors112.html): wills, sections 112.225 (who may make a will), 112.235 (signing and witnesses), 112.238 (wills not properly signed), 112.245 (interested witnesses), 112.315 (divorce)
- [ORS chapter 113](https://www.oregonlegislature.gov/bills_laws/ors/ors113.html): probate, section 113.055 (witness affidavits)
- [ORS chapter 114](https://www.oregonlegislature.gov/bills_laws/ors/ors114.html): small estates, section 114.515
- [Oregon Department of Revenue: estate tax](https://www.oregon.gov/dor/programs/individuals/pages/estate.aspx)

=== how-to-make-a-will-in-utah
title: How to make a will in Utah
category: State guides
date: 2026-12-13
summary: Utah will rules in plain English: two witnesses, handwritten wills, making your will self-proved, and small estate affidavits.
image: learn-state-utah
alt: Tovakin guide to making a will in Utah
cta: Start your Utah will free | will.html
---
A Utah will is valid without a lawyer if you are 18 or older with testamentary capacity, you sign it, and two witnesses sign it too. Utah also accepts a handwritten will with no witnesses if your signature and the important parts are in your own handwriting.

## Utah will rules at a glance

| Requirement | Utah rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older with testamentary capacity | [Utah Code 75-2-501](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S501.html) |
| Signing | You sign, or someone signs your name in your conscious presence at your direction | [75-2-502](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S502.html) |
| Witnesses | At least two | [75-2-502](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S502.html) |
| Notary | Not required. Used only to make the will self-proved | [75-2-504](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S504.html) |
| Handwritten will | Valid without witnesses if your signature and the important parts are in your handwriting | [75-2-502](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S502.html) |
| Gifts to a witness | An interested witness does not make the will or any gift invalid | [75-2-505](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S505.html) |

## Who can make a will, and who can witness it

You can make a Utah will if you are 18 or older and have testamentary capacity when you sign. That means you can identify your family and the other people in your life, understand what you own, and form a plan for who gets it. You are presumed to have capacity, even if you are under a guardianship or conservatorship ([75-2-501](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S501.html)).

Sign the will, or have someone sign your name in your conscious presence and at your direction. At least two witnesses then sign it. Anyone generally competent to be a witness can serve.

**Pick witnesses who get nothing under your will.** Utah does not void a gift to a witness, but witnesses who receive nothing make the will harder to challenge.

## What "self-proved" means

A self-proved will can be admitted to probate without anyone testifying about the signing. You acknowledge the will and your witnesses sign sworn affidavits in front of a notary or another officer who can give oaths. The officer adds a certificate under seal. You can do this at the signing or any time later ([75-2-504](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S504.html)).

**Tip:** Many banks and shipping stores have a notary on site. Ask whether they can also provide two witnesses.

## Handwritten wills in Utah

Utah accepts a handwritten will, called a holographic will, without witnesses if your signature and the will's important parts are in your own handwriting ([75-2-502](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S502.html)). Handwritten wills often leave out key details, so a typed, witnessed will is easier for your family to use.

## Probate and small estates

**Small estates.** If the estate is worth $100,000 or less after liens, a successor can collect personal property with an affidavit once 30 days have passed since the death, as long as no probate case is pending ([75-3-1201](https://le.utah.gov/xcode/Title75/Chapter3/75-3-S1201.html)).

**Will or living trust in Utah?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Utah](learn.html#how-to-make-a-living-trust-in-utah).

**Keeping your will current.** Divorce or annulment revokes gifts to a former spouse and the former spouse's relatives, and removes them as personal representative or trustee, unless the will or a court order says otherwise ([75-2-804](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S804.html)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign the will in front of your witnesses.
- Each witness signs the will.
- You acknowledge the will and your witnesses sign the affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Utah.

## Frequently asked questions

**Does a will have to be notarized in Utah?** No. A notary is needed only to make the will self-proved.

**How many witnesses does a Utah will need?** At least two.

**Is a handwritten will valid in Utah?** Yes, if your signature and the important parts are in your own handwriting.

## More Utah guides

- [How to make a living trust in Utah](learn.html#how-to-make-a-living-trust-in-utah)
- [What happens if you die without a will in Utah](learn.html#what-happens-if-you-die-without-a-will-in-utah)
- [How to avoid probate in Utah](learn.html#how-to-avoid-probate-in-utah)

## Sources

- [Utah Code 75-2-501](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S501.html): who may make a will
- [Utah Code 75-2-502](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S502.html): signing, witnesses and handwritten wills
- [Utah Code 75-2-504](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S504.html): self-proved wills
- [Utah Code 75-2-505](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S505.html): who may witness
- [Utah Code 75-2-804](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S804.html): effect of divorce
- [Utah Code 75-3-1201](https://le.utah.gov/xcode/Title75/Chapter3/75-3-S1201.html): small estates

=== how-to-make-a-will-in-nevada
title: How to make a will in Nevada
category: State guides
date: 2026-12-13
summary: Nevada will rules in plain English: two witnesses, handwritten and electronic wills, the self-proving declaration that needs no notary, and community property.
image: learn-state-nevada
alt: Tovakin guide to making a will in Nevada
cta: Start your Nevada will free | will.html
---
A Nevada will is valid without a lawyer if you are over 18 and of sound mind, you sign it, and two competent witnesses sign it in your presence. Nevada also accepts handwritten wills and electronic wills, and your witnesses can make the will self-proved without a notary.

## Nevada will rules at a glance

| Requirement | Nevada rule | Law |
|---|---|---|
| Who can make a will | Anyone of sound mind over 18 | [NRS 133.020](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec020) |
| Signing | You sign, or someone attending you signs at your express direction | [NRS 133.040](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec040) |
| Witnesses | At least two competent witnesses, who sign in your presence | [NRS 133.040](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec040) |
| Self-proving | Optional. A witness affidavit before a notary, or a declaration under penalty of perjury | [NRS 133.050](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec050) |
| Handwritten will | Valid without witnesses if the signature, date and main provisions are in your handwriting | [NRS 133.090](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec090) |
| Electronic will | Allowed if it meets Nevada's electronic will rules | [NRS 133.085](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec085) |
| Gifts to a witness | Void unless two other competent witnesses also signed | [NRS 133.060](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec060) |

## Who can make a will, and who can witness it

You can make a Nevada will if you are of sound mind and over 18.

Sign the will, or have someone with you sign it at your express direction. At least two competent witnesses then sign it in your presence.

**Pick witnesses who get nothing under your will.** Any gift in the will to a witness is void unless two other competent witnesses also signed ([NRS 133.060](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec060)).

## What "self-proved" means

Each witness can sign a statement, on the will or attached to it, confirming the facts of the signing. The court accepts it as if the witness had testified. Nevada gives two ways to do it ([NRS 133.050](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec050)):

- **Declaration:** each witness signs a declaration under penalty of perjury. No notary is needed.
- **Affidavit:** each witness signs an affidavit in front of a notary or another person authorized to give oaths.

**Tip:** Have your witnesses sign their declarations at the same sitting as the will, while everyone is in one room.

## Handwritten and electronic wills in Nevada

**Handwritten wills.** Nevada accepts a holographic will if the signature, date and main provisions are in your own handwriting. It needs no witnesses and no notary ([NRS 133.090](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec090)).

**Electronic wills.** Nevada allows a will created and kept as an electronic record. It must include the date and your electronic signature, plus at least one extra safeguard: an authentication feature tied to you, an electronic notary's signature and seal, or the electronic signatures of two witnesses ([NRS 133.085](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec085)).

## Community property, probate and small estates

**Community property.** Nevada is a [community property state](learn.html#community-property-states). Property acquired during a marriage generally belongs half to each spouse, so your will controls only your half of it.

**Small estates.** If the estate has no Nevada real estate, heirs can collect property with an affidavit 40 days after the death. The limit is $25,000, or $150,000 when the person collecting is the surviving spouse. The affidavit also requires written notice to others with an equal or better claim ([NRS 146.080](https://www.leg.state.nv.us/NRS/NRS-146.html#NRS146Sec080)).

**Will or living trust in Nevada?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Nevada](learn.html#how-to-make-a-living-trust-in-nevada).

**Keeping your will current.** Divorce or annulment revokes gifts to a former spouse and their appointment as personal representative, unless a court-approved agreement or order says otherwise ([NRS 133.115](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec115)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- Sign the will in front of both witnesses.
- Each witness signs the will while you are present.
- Each witness signs the self-proving declaration.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Nevada.

## Frequently asked questions

**Does a will have to be notarized in Nevada?** No. Your witnesses can make the will self-proved with a declaration under penalty of perjury, which needs no notary.

**How many witnesses does a Nevada will need?** At least two competent witnesses, who sign in your presence.

**Is a handwritten will valid in Nevada?** Yes, if the signature, date and main provisions are in your own handwriting.

**Can I make an electronic will in Nevada?** Yes, if it meets the requirements of NRS 133.085.

## More Nevada guides

- [How to make a living trust in Nevada](learn.html#how-to-make-a-living-trust-in-nevada)
- [What happens if you die without a will in Nevada](learn.html#what-happens-if-you-die-without-a-will-in-nevada)
- [How to avoid probate in Nevada](learn.html#how-to-avoid-probate-in-nevada)

## Sources

- [NRS 133.020](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec020): who may make a will
- [NRS 133.040](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec040): signing and witnesses
- [NRS 133.050](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec050): witness affidavits and declarations
- [NRS 133.060](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec060): witnesses who are beneficiaries
- [NRS 133.085](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec085): electronic wills
- [NRS 133.090](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec090): handwritten wills
- [NRS 133.115](https://www.leg.state.nv.us/NRS/NRS-133.html#NRS133Sec115): effect of divorce
- [NRS 146.080](https://www.leg.state.nv.us/NRS/NRS-146.html#NRS146Sec080): small estates

=== how-to-make-a-will-in-iowa
title: How to make a will in Iowa
category: State guides
date: 2026-12-13
summary: Iowa will rules in plain English: telling your witnesses, signing in front of each other, self-proved wills, small estates and the end of Iowa's inheritance tax.
image: learn-state-iowa
alt: Tovakin guide to making a will in Iowa
cta: Start your Iowa will free | will.html
---
An Iowa will is valid without a lawyer if you are an adult of sound mind, you declare the document is your will, and two witnesses sign it in front of you and each other. Iowa does not accept unwitnessed handwritten wills, and it no longer has an inheritance tax.

## Iowa will rules at a glance

| Requirement | Iowa rule | Law |
|---|---|---|
| Who can make a will | Anyone of full age and sound mind | [Iowa Code 633.264](https://www.legis.iowa.gov/docs/code/633.264.pdf) |
| Signing | You sign, or someone signs for you in your presence and at your direction | [633.279](https://www.legis.iowa.gov/docs/code/633.279.pdf) |
| Telling the witnesses | You declare the document is your will | [633.279](https://www.legis.iowa.gov/docs/code/633.279.pdf) |
| Witnesses | Two competent witnesses, who sign at your request in your presence and in each other's presence | [633.279](https://www.legis.iowa.gov/docs/code/633.279.pdf) |
| Self-proving | Optional. You acknowledge and the witnesses swear before a notary | [633.279](https://www.legis.iowa.gov/docs/code/633.279.pdf) |
| Handwritten will | No special rule. It needs two witnesses | [633.279](https://www.legis.iowa.gov/docs/code/633.279.pdf) |
| Gifts to a witness | The witness loses anything above their no-will share, unless two disinterested witnesses also signed | [633.281](https://www.legis.iowa.gov/docs/code/633.281.pdf) |

## Who can make a will, and who can witness it

You can make an Iowa will if you are of full age and sound mind.

Iowa wants all three of you together. You declare to your two witnesses that the document is your will and sign it, or have someone sign for you in your presence and at your direction. The witnesses then sign at your request, in your presence and in each other's presence. Iowa counts real-time video, where everyone can see and hear each other, as being present ([633.279](https://www.legis.iowa.gov/docs/code/633.279.pdf)).

**Pick witnesses who get nothing under your will.** A witness who inherits under the will does not make it invalid, but they lose any gift above what they would have received without a will, unless two disinterested witnesses also signed ([633.281](https://www.legis.iowa.gov/docs/code/633.281.pdf)).

## What "self-proved" means

A self-proved will can be admitted to probate without the witnesses testifying. You acknowledge the will and your witnesses sign affidavits in front of a notary or another officer authorized to give oaths, who adds a notarial certificate. You can do this at the signing or later ([633.279](https://www.legis.iowa.gov/docs/code/633.279.pdf)).

**Tip:** Do the self-proving step at the signing, while you, both witnesses and the notary are in the same room.

## Handwritten wills in Iowa

Iowa has no special rule for unwitnessed handwritten wills. A handwritten will needs two witnesses and the same signing steps as a typed one.

## Probate, small estates and taxes

**Small estates.** If the estate has no real estate and its personal property is worth $50,000 or less, a successor can collect it with an affidavit once 40 days have passed since the death ([633.356](https://www.legis.iowa.gov/docs/code/633.356.pdf)).

**Inheritance tax.** Iowa repealed its inheritance tax for deaths on or after January 1, 2025 ([Iowa Code 450.98](https://www.legis.iowa.gov/docs/code/450.98.pdf)).

**Will or living trust in Iowa?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Iowa](learn.html#how-to-make-a-living-trust-in-iowa).

**Keeping your will current.** Divorce revokes gifts and appointments to a former spouse and the former spouse's relatives, unless the will says otherwise ([633.271](https://www.legis.iowa.gov/docs/code/633.271.pdf)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- With both witnesses in the room, tell them the document is your will.
- Sign the will while both witnesses watch.
- Each witness signs while you and the other witness watch.
- You acknowledge the will and your witnesses sign the affidavit in front of the notary.
- Store the original where your executor can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Iowa.

## Frequently asked questions

**Does a will have to be notarized in Iowa?** No. A notary is needed only to make the will self-proved.

**How many witnesses does an Iowa will need?** Two, who sign in your presence and in each other's presence.

**Is a handwritten will valid in Iowa?** Only if two people witness it like any other will.

**Does Iowa have an inheritance tax?** Not for deaths on or after January 1, 2025.

## More Iowa guides

- [How to make a living trust in Iowa](learn.html#how-to-make-a-living-trust-in-iowa)
- [What happens if you die without a will in Iowa](learn.html#what-happens-if-you-die-without-a-will-in-iowa)
- [How to avoid probate in Iowa](learn.html#how-to-avoid-probate-in-iowa)

## Sources

- [Iowa Code 633.264](https://www.legis.iowa.gov/docs/code/633.264.pdf): who may make a will
- [Iowa Code 633.271](https://www.legis.iowa.gov/docs/code/633.271.pdf): effect of divorce
- [Iowa Code 633.279](https://www.legis.iowa.gov/docs/code/633.279.pdf): signing, witnesses and self-proved wills
- [Iowa Code 633.281](https://www.legis.iowa.gov/docs/code/633.281.pdf): witnesses who are beneficiaries
- [Iowa Code 633.356](https://www.legis.iowa.gov/docs/code/633.356.pdf): small estates
- [Iowa Code 450.98](https://www.legis.iowa.gov/docs/code/450.98.pdf): end of the inheritance tax

=== how-to-make-a-will-in-arkansas
title: How to make a will in Arkansas
category: State guides
date: 2026-12-13
summary: Arkansas will rules in plain English: telling your witnesses, signing at the end, handwritten wills, witness affidavits and small estates.
image: learn-state-arkansas
alt: Tovakin guide to making a will in Arkansas
cta: Start your Arkansas will free | will.html
---
An Arkansas will is valid without a lawyer if you are 18 or older and of sound mind, you tell two witnesses the document is your will, sign it at the end in front of them, and they sign at your request. Arkansas also accepts a will written entirely in your own handwriting.

## Arkansas will rules at a glance

| Requirement | Arkansas rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older of sound mind | [Ark. Code 28-25-101](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-101/) |
| Telling the witnesses | You declare to the witnesses that the document is your will | [28-25-103](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-103/) |
| Where you sign | At the end of the will, in front of at least two witnesses | [28-25-103](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-103/) |
| Witnesses | At least two, 18 or older, who sign at your request and in your presence | [28-25-102, 103](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-103/) |
| Witness affidavit | Optional. Sworn before an officer who can give oaths, at signing or later | [28-25-106](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-106/) |
| Handwritten will | Valid if the whole will and signature are in your handwriting. Three people must later confirm the handwriting | [28-25-104](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-104/) |
| Gifts to a witness | The witness loses anything above their no-will share, unless two disinterested witnesses also signed | [28-25-102](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-102/) |

## Who can make a will, and who can witness it

You can make an Arkansas will if you are 18 or older and of sound mind.

Tell your witnesses the document is your will, then sign it at the end while they watch, or acknowledge a signature you already made. If you can't sign, you can sign with a mark, or have someone sign your name in your presence, write their own name and state that they signed at your request. Each witness then signs at your request and in your presence. Witnesses must be 18 or older.

**Pick witnesses who get nothing under your will.** A witness who inherits does not make the will invalid, but they lose any gift above what they would have received without a will, unless two other qualified, disinterested witnesses also signed ([28-25-102](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-102/)).

## Making probate easier

Any witness can sign an affidavit in front of a notary or another officer who can give oaths, stating the facts they would tell the court. It is written on the will or securely attached to it. If no one contests the will, the court can accept it as if the witness had testified. The affidavit can be signed at the signing, later at your request, or even after your death ([28-25-106](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-106/)).

**Tip:** Have your witnesses sign their affidavits at the same sitting as the will, in front of a notary.

## Handwritten wills in Arkansas

Arkansas accepts a will if the entire body and the signature are in your own handwriting. It needs no witnesses when you sign it, but after your death at least three credible, disinterested people must confirm the handwriting and signature are yours ([28-25-104](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-104/)). If your family can't find three such people, the will can fail.

## Probate and small estates

**Small estates.** If the estate is worth $100,000 or less, not counting the homestead and family allowances, a distributee can collect it with an affidavit once 45 days have passed since the death. If real estate is involved, notice must also be published ([28-41-101](https://law.justia.com/codes/arkansas/title-28/subtitle-4/chapter-41/section-28-41-101/)).

**Will or living trust in Arkansas?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Arkansas](learn.html#how-to-make-a-living-trust-in-arkansas).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two witnesses, 18 or older, who receive nothing under the will.
- If you want witness affidavits, book a notary for the same meeting.
- Tell both witnesses the document is your will.
- Sign at the end of the will while they watch.
- Each witness signs at your request while you are present.
- Your witnesses sign their affidavits in front of the notary.
- Store the original where your executor can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Arkansas.

## Frequently asked questions

**Does a will have to be notarized in Arkansas?** No. A notary is used only for the optional witness affidavits.

**How many witnesses does an Arkansas will need?** At least two, 18 or older, who sign at your request and in your presence.

**Is a handwritten will valid in Arkansas?** Yes, if the entire will and the signature are in your handwriting. Three people must later confirm the handwriting.

## More Arkansas guides

- [How to make a living trust in Arkansas](learn.html#how-to-make-a-living-trust-in-arkansas)
- [What happens if you die without a will in Arkansas](learn.html#what-happens-if-you-die-without-a-will-in-arkansas)
- [How to avoid probate in Arkansas](learn.html#how-to-avoid-probate-in-arkansas)

## Sources

- [Arkansas Code 28-25-101](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-101/): who may make a will
- [Arkansas Code 28-25-102](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-102/): who may witness
- [Arkansas Code 28-25-103](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-103/): signing and witnesses
- [Arkansas Code 28-25-104](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-104/): handwritten wills
- [Arkansas Code 28-25-106](https://law.justia.com/codes/arkansas/title-28/subtitle-3/chapter-25/section-28-25-106/): witness affidavits
- [Arkansas Code 28-41-101](https://law.justia.com/codes/arkansas/title-28/subtitle-4/chapter-41/section-28-41-101/): small estates

=== how-to-make-a-will-in-kansas
title: How to make a will in Kansas
category: State guides
date: 2026-12-13
summary: Kansas will rules in plain English: signing at the end, two witnesses, self-proved wills, gifts to witnesses and small estate affidavits.
image: learn-state-kansas
alt: Tovakin guide to making a will in Kansas
cta: Start your Kansas will free | will.html
---
A Kansas will is valid without a lawyer if you are an adult of sound mind, you sign it at the end, and two witnesses who saw you sign or heard you acknowledge it sign in your presence. Kansas does not accept unwitnessed handwritten wills.

## Kansas will rules at a glance

| Requirement | Kansas rule | Law |
|---|---|---|
| Who can make a will | Anyone of sound mind who has the rights of an adult | [K.S.A. 59-601](https://www.ksrevisor.gov/statutes/chapters/ch59/059_006_0001.html) |
| Where you sign | At the end, or someone signs for you in your presence at your express direction | [K.S.A. 59-606](https://www.ksrevisor.gov/statutes/chapters/ch59/059_006_0006.html) |
| Witnesses | Two or more, who saw you sign or heard you acknowledge the will, and sign in your presence | [K.S.A. 59-606](https://www.ksrevisor.gov/statutes/chapters/ch59/059_006_0006.html) |
| Self-proving | Optional. Before a notary, at signing or later | [K.S.A. 59-606](https://www.ksrevisor.gov/statutes/chapters/ch59/059_006_0006.html) |
| Handwritten will | No special rule. It needs two witnesses | [K.S.A. 59-606](https://www.ksrevisor.gov/statutes/chapters/ch59/059_006_0006.html) |
| Gifts to a witness | Void unless two other witnesses who are not beneficiaries signed. The witness keeps up to their no-will share | [K.S.A. 59-604](https://www.ksrevisor.gov/statutes/chapters/ch59/059_006_0004.html) |

## Who can make a will, and who can witness it

You can make a Kansas will if you are of sound mind and have the rights of an adult.

Sign the will at the end, or have someone sign for you in your presence and at your express direction. At least two competent witnesses must each see you sign or hear you acknowledge the will, and then sign it in your presence.

**Pick witnesses who get nothing under your will.** A gift to a witness is void unless two other competent witnesses who are not beneficiaries also signed. A witness who would have inherited without a will can still receive up to that amount ([K.S.A. 59-604](https://www.ksrevisor.gov/statutes/chapters/ch59/059_006_0004.html)).

## What "self-proved" means

A self-proved will is admitted to probate without any witness testifying, unless someone contests it. You and your witnesses sign acknowledgments and affidavits in front of a notary or another officer who can take acknowledgments and give oaths. The officer's certificate is attached to the will. You can do this at the signing, or later while you and your witnesses are living ([K.S.A. 59-606](https://www.ksrevisor.gov/statutes/chapters/ch59/059_006_0006.html)).

**Tip:** If the self-proving affidavit is signed at the same time as the will, Kansas does not require any other witness signatures or attestation clause.

## Handwritten wills in Kansas

Kansas has no special rule for unwitnessed handwritten wills. A handwritten will must be signed at the end and witnessed by two people like any other.

## Probate and small estates

**Small estates.** If the estate's probate assets are worth $75,000 or less, a successor can collect personal property with an affidavit, without opening probate ([K.S.A. 59-1507b](https://www.ksrevisor.gov/statutes/chapters/ch59/059_015_0007b.html)).

**Will or living trust in Kansas?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Kansas](learn.html#how-to-make-a-living-trust-in-kansas).

**Keeping your will current.** Divorce revokes everything in the will for your former spouse. Kansas also revokes a will if you marry after making it and then have or adopt a child, so make a new will after those changes ([K.S.A. 59-610](https://www.ksrevisor.gov/statutes/chapters/ch59/059_006_0010.html)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign at the end of the will while both witnesses watch.
- Each witness signs while you are present.
- You and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your executor can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Kansas.

## Frequently asked questions

**Does a will have to be notarized in Kansas?** No. A notary is needed only to make the will self-proved.

**How many witnesses does a Kansas will need?** At least two, who saw you sign or heard you acknowledge the will.

**Is a handwritten will valid in Kansas?** Only if two people witness it like any other will.

**Does getting married or having a child affect my Kansas will?** Yes. Marrying after you make your will and then having or adopting a child revokes it.

## More Kansas guides

- [How to make a living trust in Kansas](learn.html#how-to-make-a-living-trust-in-kansas)
- [What happens if you die without a will in Kansas](learn.html#what-happens-if-you-die-without-a-will-in-kansas)
- [How to avoid probate in Kansas](learn.html#how-to-avoid-probate-in-kansas)

## Sources

- [K.S.A. 59-601](https://www.ksrevisor.gov/statutes/chapters/ch59/059_006_0001.html): who may make a will
- [K.S.A. 59-604](https://www.ksrevisor.gov/statutes/chapters/ch59/059_006_0004.html): witnesses who are beneficiaries
- [K.S.A. 59-606](https://www.ksrevisor.gov/statutes/chapters/ch59/059_006_0006.html): signing, witnesses and self-proved wills
- [K.S.A. 59-610](https://www.ksrevisor.gov/statutes/chapters/ch59/059_006_0010.html): revocation by marriage, children and divorce
- [K.S.A. 59-1507b](https://www.ksrevisor.gov/statutes/chapters/ch59/059_015_0007b.html): small estate affidavit

=== how-to-make-a-will-in-new-mexico
title: How to make a will in New Mexico
category: State guides
date: 2026-12-13
summary: New Mexico will rules in plain English: witnesses who sign in front of each other, self-proved wills, community property and small estates.
image: learn-state-new-mexico
alt: Tovakin guide to making a will in New Mexico
cta: Start your New Mexico will free | will.html
---
A New Mexico will is valid without a lawyer if you are 18 or older (or an emancipated minor) and of sound mind, and two witnesses watch you sign and then sign in front of you and each other. New Mexico is also a community property state, which affects what your will controls.

## New Mexico will rules at a glance

| Requirement | New Mexico rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older, or an emancipated minor, of sound mind | [NMSA 45-2-501](https://law.justia.com/codes/new-mexico/chapter-45/article-2/part-5/section-45-2-501/) |
| Signing | You sign, or someone signs your name in your presence at your direction | [45-2-502](https://law.justia.com/codes/new-mexico/chapter-45/article-2/part-5/section-45-2-502/) |
| Witnesses | At least two, who watch you sign and sign in your presence and each other's | [45-2-502](https://law.justia.com/codes/new-mexico/chapter-45/article-2/part-5/section-45-2-502/) |
| Notary | Not required. Used only to make the will self-proved | [45-2-504](https://law.justia.com/codes/new-mexico/chapter-45/article-2/part-5/section-45-2-504/) |
| Handwritten will | No special rule. It needs two witnesses | [45-2-502](https://law.justia.com/codes/new-mexico/chapter-45/article-2/part-5/section-45-2-502/) |
| Gifts to a witness | An interested witness does not make the will or any gift invalid | [45-2-505](https://law.justia.com/codes/new-mexico/chapter-45/article-2/part-5/section-45-2-505/) |

## Who can make a will, and who can witness it

You can make a New Mexico will if you are of sound mind and 18 or older, or an emancipated minor.

New Mexico wants all three of you together. Each witness must watch you sign, or watch someone sign for you at your direction. Then both witnesses sign in your presence and in each other's presence ([45-2-502](https://law.justia.com/codes/new-mexico/chapter-45/article-2/part-5/section-45-2-502/)).

**Pick witnesses who get nothing under your will.** New Mexico does not void a gift to a witness, but witnesses who receive nothing make the will harder to challenge.

## What "self-proved" means

A self-proved will can be admitted to probate without anyone testifying about the signing. You and your witnesses sign acknowledgments and affidavits in front of a notary or another officer who can give oaths, who adds a certificate under seal. You can do this at the signing or any time later ([45-2-504](https://law.justia.com/codes/new-mexico/chapter-45/article-2/part-5/section-45-2-504/)).

**Tip:** Bring your witnesses and a notary together once, and do the signing and the self-proving at the same sitting.

## Handwritten wills in New Mexico

New Mexico has no special rule for unwitnessed handwritten wills. A handwritten will needs two witnesses and the same signing steps as a typed one.

## Community property, probate and small estates

**Community property.** New Mexico is a [community property state](learn.html#community-property-states). Property acquired during a marriage generally belongs half to each spouse, so your will controls only your half of it.

**Small estates.** If the entire estate is worth $50,000 or less after liens, a successor can collect personal property with an affidavit once 30 days have passed since the death, as long as no probate case is pending. The affidavit can't be used for real estate ([45-3-1201](https://law.justia.com/codes/new-mexico/chapter-45/article-3/part-12/section-45-3-1201/)).

**Will or living trust in New Mexico?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in New Mexico](learn.html#how-to-make-a-living-trust-in-new-mexico).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign the will while both witnesses watch.
- Each witness signs while you and the other witness watch.
- You and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for New Mexico.

## Frequently asked questions

**Does a will have to be notarized in New Mexico?** No. A notary is needed only to make the will self-proved.

**How many witnesses does a New Mexico will need?** At least two, who watch you sign and sign in front of you and each other.

**Is a handwritten will valid in New Mexico?** Only if two people witness it like any other will.

## More New Mexico guides

- [How to make a living trust in New Mexico](learn.html#how-to-make-a-living-trust-in-new-mexico)
- [What happens if you die without a will in New Mexico](learn.html#what-happens-if-you-die-without-a-will-in-new-mexico)
- [How to avoid probate in New Mexico](learn.html#how-to-avoid-probate-in-new-mexico)

## Sources

- [NMSA 45-2-501](https://law.justia.com/codes/new-mexico/chapter-45/article-2/part-5/section-45-2-501/): who may make a will
- [NMSA 45-2-502](https://law.justia.com/codes/new-mexico/chapter-45/article-2/part-5/section-45-2-502/): signing and witnesses
- [NMSA 45-2-504](https://law.justia.com/codes/new-mexico/chapter-45/article-2/part-5/section-45-2-504/): self-proved wills
- [NMSA 45-2-505](https://law.justia.com/codes/new-mexico/chapter-45/article-2/part-5/section-45-2-505/): who may witness
- [NMSA 45-3-1201](https://law.justia.com/codes/new-mexico/chapter-45/article-3/part-12/section-45-3-1201/): small estates

=== how-to-make-a-will-in-nebraska
title: How to make a will in Nebraska
category: State guides
date: 2026-12-13
summary: Nebraska will rules in plain English: two witnesses, handwritten wills, self-proved wills, small estates and Nebraska's inheritance tax.
image: learn-state-nebraska
alt: Tovakin guide to making a will in Nebraska
cta: Start your Nebraska will free | will.html
---
A Nebraska will is valid without a lawyer if you are 18 or older and of sound mind, you sign it, and two witnesses who saw you sign or heard you acknowledge it sign too. Nebraska also accepts handwritten wills, and it is one of the few states with an inheritance tax.

## Nebraska will rules at a glance

| Requirement | Nebraska rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older, or not a minor, of sound mind | [Neb. Rev. Stat. 30-2326](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2326) |
| Signing | You sign the written will | [30-2327](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2327) |
| Witnesses | At least two, who each saw you sign or heard you acknowledge your signature or the will | [30-2327](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2327) |
| Notary | Not required. Used only to make the will self-proved | [30-2329](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2329) |
| Handwritten will | Valid without witnesses if the signature, main provisions and date are in your handwriting | [30-2328](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2328) |
| Gifts to a witness | Limited to the witness's no-will share unless at least one disinterested witness also signed | [30-2330](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2330) |

## Who can make a will, and who can witness it

You can make a Nebraska will if you are 18 or older, or otherwise not a minor, and of sound mind.

Sign your will in writing. At least two witnesses must each see you sign, or hear you acknowledge your signature or the will, and then sign it themselves. Anyone generally competent to be a witness can serve.

**Pick witnesses who get nothing under your will.** An interested witness does not make the will invalid. But unless at least one disinterested witness also signed, the interested witness can receive only up to what they would have inherited without a will ([30-2330](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2330)).

## What "self-proved" means

A self-proved will can be admitted to probate without anyone testifying about the signing. You and your witnesses sign acknowledgments and affidavits in front of a notary or another officer who can give oaths, who adds a certificate with an official seal. You can do this at the signing or any time later ([30-2329](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2329)).

**Tip:** Bring your witnesses and a notary together once, and do the signing and the self-proving at the same sitting.

## Handwritten wills in Nebraska

Nebraska accepts a holographic will, witnessed or not, if your signature, the main provisions and an indication of the date are in your own handwriting ([30-2328](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2328)). Only the handwritten parts count, and handwritten wills often leave out key details, so a typed, witnessed will is easier for your family to use.

## Probate, small estates and inheritance tax

**Small estates.** If all personal property is worth $100,000 or less after liens, a successor can collect it with an affidavit once 30 days have passed since the death ([30-24,125](https://nebraskalegislature.gov/laws/statutes.php?statute=30-24,125)).

**Inheritance tax.** Nebraska counties collect an inheritance tax from the people who inherit. For deaths from 2023 on, close relatives such as children, parents, grandchildren and siblings pay 1% on what they receive above $100,000 each. Property left to a surviving spouse is exempt. Other heirs pay higher rates ([77-2004](https://nebraskalegislature.gov/laws/statutes.php?statute=77-2004)).

**Will or living trust in Nebraska?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private, though it does not avoid the inheritance tax. Read [how to make a living trust in Nebraska](learn.html#how-to-make-a-living-trust-in-nebraska).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign the will in front of both witnesses.
- Each witness signs the will.
- You and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Nebraska.

## Frequently asked questions

**Does a will have to be notarized in Nebraska?** No. A notary is needed only to make the will self-proved.

**How many witnesses does a Nebraska will need?** At least two.

**Is a handwritten will valid in Nebraska?** Yes, if your signature, the main provisions and the date are in your handwriting.

**Does Nebraska have an inheritance tax?** Yes. It is collected by counties, and close relatives pay 1% above $100,000 each. Spouses are exempt.

## More Nebraska guides

- [How to make a living trust in Nebraska](learn.html#how-to-make-a-living-trust-in-nebraska)
- [What happens if you die without a will in Nebraska](learn.html#what-happens-if-you-die-without-a-will-in-nebraska)
- [How to avoid probate in Nebraska](learn.html#how-to-avoid-probate-in-nebraska)

## Sources

- [Neb. Rev. Stat. 30-2326](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2326): who may make a will
- [Neb. Rev. Stat. 30-2327](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2327): signing and witnesses
- [Neb. Rev. Stat. 30-2328](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2328): handwritten wills
- [Neb. Rev. Stat. 30-2329](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2329): self-proved wills
- [Neb. Rev. Stat. 30-2330](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2330): who may witness
- [Neb. Rev. Stat. 30-24,125](https://nebraskalegislature.gov/laws/statutes.php?statute=30-24,125): small estates
- [Neb. Rev. Stat. 77-2004](https://nebraskalegislature.gov/laws/statutes.php?statute=77-2004): inheritance tax for close relatives

=== how-to-make-a-will-in-west-virginia
title: How to make a will in West Virginia
category: State guides
date: 2026-12-13
summary: West Virginia will rules in plain English: two witnesses at the same time, handwritten wills, witness affidavits and small estates.
image: learn-state-west-virginia
alt: Tovakin guide to making a will in West Virginia
cta: Start your West Virginia will free | will.html
---
A West Virginia will is valid without a lawyer if you are 18 or older and of sound mind, and you sign it in front of two witnesses who are there at the same time and sign in front of you and each other. A will written entirely in your own handwriting needs no witnesses.

## West Virginia will rules at a glance

| Requirement | West Virginia rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older who is not of unsound mind | [W. Va. Code 41-1-2](https://code.wvlegislature.gov/41-1-2/) |
| Signing | You sign, or someone signs for you in your presence and at your direction | [41-1-3](https://code.wvlegislature.gov/41-1-3/) |
| Witnesses | At least two, present at the same time, who sign in your presence and each other's | [41-1-3](https://code.wvlegislature.gov/41-1-3/) |
| Witness affidavit | Optional. Sworn before an officer who can give oaths while you are living | [41-5-15](https://code.wvlegislature.gov/41-5-15/) |
| Handwritten will | Valid without witnesses if wholly in your handwriting and signed | [41-1-3](https://code.wvlegislature.gov/41-1-3/) |
| Gifts to a witness | Void, except the witness keeps up to their no-will share | [41-2-1](https://code.wvlegislature.gov/41-2-1/) |

## Who can make a will, and who can witness it

You can make a West Virginia will if you are 18 or older and of sound mind.

Sign the will, or acknowledge your signature, while both witnesses are present at the same time. The witnesses then sign in your presence and in each other's presence. No special attestation wording is required ([41-1-3](https://code.wvlegislature.gov/41-1-3/)).

**Pick witnesses who get nothing under your will.** If a witness, or a witness's spouse, receives a gift under the will, the gift is void. The witness keeps only up to what they would have received without a will ([41-2-1](https://code.wvlegislature.gov/41-2-1/)).

## Making probate easier

At your request, your witnesses can sign affidavits in front of a notary or another officer who can give oaths, while you are living. Keep the affidavits with the will. When the will is offered for probate, they count the same as live testimony, though not if someone contests the will ([41-5-15](https://code.wvlegislature.gov/41-5-15/)).

**Tip:** Have your witnesses sign their affidavits at the same sitting as the will, in front of a notary.

## Handwritten wills in West Virginia

West Virginia accepts a will that is wholly in your own handwriting and signed by you, with no witnesses ([41-1-3](https://code.wvlegislature.gov/41-1-3/)). Any typed or printed words can cause problems, and handwritten wills often leave out key details, so a typed, witnessed will is easier for your family to use.

## Probate and small estates

**Small estates.** If the probate estate has no real estate and its personal property is worth $50,000 or less, a successor can file a small estate affidavit with the county clerk. The wait is 30 days after the death if the successor is named as executor in the will, and 60 days otherwise ([44-1A-2](https://code.wvlegislature.gov/44-1A-2/)).

**Will or living trust in West Virginia?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in West Virginia](learn.html#how-to-make-a-living-trust-in-west-virginia).

**Keeping your will current.** Divorce or annulment revokes gifts to a former spouse and removes them as executor, trustee or guardian, unless the will says otherwise ([41-1-6](https://code.wvlegislature.gov/41-1-6/)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will, and whose spouses receive nothing either.
- If you want witness affidavits, book a notary for the same meeting.
- With both witnesses in the room at the same time, sign the will.
- Each witness signs while you and the other witness watch.
- Your witnesses sign their affidavits in front of the notary.
- Store the original, with the affidavits, where your executor can find it.

Your download comes with step-by-step [signing instructions](signing.html) for West Virginia.

## Frequently asked questions

**Does a will have to be notarized in West Virginia?** No. A notary is used only for the optional witness affidavits.

**Do my witnesses have to be there at the same time?** Yes. Both must be present when you sign or acknowledge the will, and they sign in front of you and each other.

**Is a handwritten will valid in West Virginia?** Yes, if it is wholly in your handwriting and signed.

## More West Virginia guides

- [How to make a living trust in West Virginia](learn.html#how-to-make-a-living-trust-in-west-virginia)
- [What happens if you die without a will in West Virginia](learn.html#what-happens-if-you-die-without-a-will-in-west-virginia)
- [How to avoid probate in West Virginia](learn.html#how-to-avoid-probate-in-west-virginia)

## Sources

- [W. Va. Code 41-1-2](https://code.wvlegislature.gov/41-1-2/): who may make a will
- [W. Va. Code 41-1-3](https://code.wvlegislature.gov/41-1-3/): signing, witnesses and handwritten wills
- [W. Va. Code 41-1-6](https://code.wvlegislature.gov/41-1-6/): effect of divorce
- [W. Va. Code 41-2-1](https://code.wvlegislature.gov/41-2-1/): witnesses who are beneficiaries
- [W. Va. Code 41-5-15](https://code.wvlegislature.gov/41-5-15/): witness affidavits
- [W. Va. Code 44-1A-2](https://code.wvlegislature.gov/44-1A-2/): small estates

=== how-to-make-a-will-in-idaho
title: How to make a will in Idaho
category: State guides
date: 2026-12-13
summary: Idaho will rules in plain English: two adult witnesses, handwritten wills, self-proved wills, community property and small estates.
image: learn-state-idaho
alt: Tovakin guide to making a will in Idaho
cta: Start your Idaho will free | will.html
---
An Idaho will is valid without a lawyer if you are 18 or older (or an emancipated minor) and of sound mind, you sign it, and two adult witnesses who saw you sign or heard you acknowledge it sign too. Idaho also accepts handwritten wills, and it is a community property state.

## Idaho will rules at a glance

| Requirement | Idaho rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older, or an emancipated minor, of sound mind | [Idaho Code 15-2-501](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-501/) |
| Signing | You sign, or someone signs your name in your presence at your direction | [15-2-502](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-502/) |
| Witnesses | At least two, 18 or older, who each saw you sign or heard you acknowledge the will | [15-2-502, 505](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-502/) |
| Notary | Not required. Used only to make the will self-proved | [15-2-504](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-504/) |
| Handwritten will | Valid without witnesses if the signature and main provisions are in your handwriting | [15-2-503](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-503/) |
| Gifts to a witness | An interested witness does not make the will or any part of it invalid | [15-2-505](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-505/) |

## Who can make a will, and who can witness it

You can make an Idaho will if you are of sound mind and 18 or older, or an emancipated minor.

Sign the will, or have someone sign your name in your presence and at your direction. At least two witnesses must each see you sign, or hear you acknowledge your signature or the will, and then sign it. Idaho requires witnesses to be 18 or older ([15-2-505](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-505/)).

**Pick witnesses who get nothing under your will.** Idaho does not void a gift to a witness, but witnesses who receive nothing make the will harder to challenge.

## What "self-proved" means

A self-proved will can be admitted to probate without anyone testifying about the signing. You and your witnesses sign acknowledgments and affidavits in front of a notary or another officer who can give oaths, who adds a certificate under seal. You can do this at the signing or any time later ([15-2-504](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-504/)).

**Tip:** Bring your witnesses and a notary together once, and do the signing and the self-proving at the same sitting.

## Handwritten wills in Idaho

Idaho accepts a holographic will, witnessed or not, if your signature and the will's main provisions are in your own handwriting ([15-2-503](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-503/)). Handwritten wills often leave out key details, so a typed, witnessed will is easier for your family to use.

## Community property, probate and small estates

**Community property.** Idaho is a [community property state](learn.html#community-property-states). Property acquired during a marriage generally belongs half to each spouse, so your will controls only your half of it.

**Small estates.** If the probate estate is worth $100,000 or less after liens, a successor can collect it with an affidavit once 30 days have passed since the death ([15-3-1201](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH3/SECT15-3-1201/)).

**Will or living trust in Idaho?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Idaho](learn.html#how-to-make-a-living-trust-in-idaho).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two witnesses, 18 or older, who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign the will in front of both witnesses.
- Each witness signs the will.
- You and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Idaho.

## Frequently asked questions

**Does a will have to be notarized in Idaho?** No. A notary is needed only to make the will self-proved.

**How many witnesses does an Idaho will need?** At least two, who are 18 or older.

**Is a handwritten will valid in Idaho?** Yes, if your signature and the main provisions are in your own handwriting.

## More Idaho guides

- [How to make a living trust in Idaho](learn.html#how-to-make-a-living-trust-in-idaho)
- [What happens if you die without a will in Idaho](learn.html#what-happens-if-you-die-without-a-will-in-idaho)
- [How to avoid probate in Idaho](learn.html#how-to-avoid-probate-in-idaho)

## Sources

- [Idaho Code 15-2-501](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-501/): who may make a will
- [Idaho Code 15-2-502](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-502/): signing and witnesses
- [Idaho Code 15-2-503](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-503/): handwritten wills
- [Idaho Code 15-2-504](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-504/): self-proved wills
- [Idaho Code 15-2-505](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-505/): who may witness
- [Idaho Code 15-3-1201](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH3/SECT15-3-1201/): small estates

=== how-to-make-a-will-in-maine
title: How to make a will in Maine
category: State guides
date: 2026-12-13
summary: Maine will rules in plain English: two witnesses, handwritten wills, self-proved wills, small estates and Maine's estate tax.
image: learn-state-maine
alt: Tovakin guide to making a will in Maine
cta: Start your Maine will free | will.html
---
A Maine will is valid without a lawyer if you are 18 or older (or an emancipated minor) and of sound mind, you sign it, and two witnesses sign within a reasonable time after seeing you sign or acknowledge it. Maine also accepts handwritten wills and has its own estate tax.

## Maine will rules at a glance

| Requirement | Maine rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older, or an emancipated minor, of sound mind | [18-C M.R.S. 2-501](https://legislature.maine.gov/statutes/18-C/title18-Csec2-501.html) |
| Signing | You sign, or someone signs your name in your conscious presence at your direction | [2-502](https://legislature.maine.gov/statutes/18-C/title18-Csec2-502.html) |
| Witnesses | At least two, who each sign within a reasonable time after seeing you sign or acknowledge the will | [2-502](https://legislature.maine.gov/statutes/18-C/title18-Csec2-502.html) |
| Notary | Not required. Used only to make the will self-proved | [2-503](https://legislature.maine.gov/statutes/18-C/title18-Csec2-503.html) |
| Handwritten will | Valid without witnesses if the signature and main provisions are in your handwriting | [2-502](https://legislature.maine.gov/statutes/18-C/title18-Csec2-502.html) |
| Gifts to a witness | An interested witness does not make the will invalid | [2-504](https://legislature.maine.gov/statutes/18-C/title18-Csec2-504.html) |

## Who can make a will, and who can witness it

You can make a Maine will if you are of sound mind and 18 or older, or a legally emancipated minor.

Sign the will, or have someone sign your name in your conscious presence and at your direction. At least two witnesses must each see you sign, or hear you acknowledge your signature or the will, and then sign within a reasonable time. Anyone generally competent to be a witness can serve.

**Pick witnesses who get nothing under your will.** Maine does not void a will because a witness inherits under it, but witnesses who receive nothing make the will harder to challenge.

## What "self-proved" means

A self-proved will can be admitted to probate without anyone testifying about the signing. You and your witnesses sign sworn affidavits in front of a notary or another officer who can give oaths, who certifies them. You can do this at the signing or later, and the statute includes the forms to use ([2-503](https://legislature.maine.gov/statutes/18-C/title18-Csec2-503.html)).

**Tip:** Bring your witnesses and a notary together once, and do the signing and the self-proving at the same sitting.

## Handwritten wills in Maine

Maine accepts a holographic will, witnessed or not, if your signature and the will's main provisions are in your own handwriting ([2-502](https://legislature.maine.gov/statutes/18-C/title18-Csec2-502.html)). Handwritten wills often leave out key details, so a typed, witnessed will is easier for your family to use.

## Probate, small estates and estate tax

**Small estates.** If the entire estate is worth $40,000 or less after liens, adjusted each year for inflation, a successor can collect personal property with an affidavit once 30 days have passed since the death ([18-C M.R.S. 3-1201](https://legislature.maine.gov/statutes/18-C/title18-Csec3-1201.html)).

**Estate tax.** Maine has its own estate tax. For deaths in 2025, the exclusion amount is $7,000,000, and it is adjusted each year ([Maine Revenue Services](https://www.maine.gov/revenue/taxes/income-estate-tax/estate-tax-706me)).

**Will or living trust in Maine?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Maine](learn.html#how-to-make-a-living-trust-in-maine).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign the will in front of both witnesses.
- Each witness signs the will.
- You and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Maine.

## Frequently asked questions

**Does a will have to be notarized in Maine?** No. A notary is needed only to make the will self-proved.

**How many witnesses does a Maine will need?** At least two.

**Is a handwritten will valid in Maine?** Yes, if your signature and the main provisions are in your own handwriting.

**Does Maine have an estate tax?** Yes. For deaths in 2025, the exclusion amount is $7,000,000.

## More Maine guides

- [How to make a living trust in Maine](learn.html#how-to-make-a-living-trust-in-maine)
- [What happens if you die without a will in Maine](learn.html#what-happens-if-you-die-without-a-will-in-maine)
- [How to avoid probate in Maine](learn.html#how-to-avoid-probate-in-maine)

## Sources

- [18-C M.R.S. 2-501](https://legislature.maine.gov/statutes/18-C/title18-Csec2-501.html): who may make a will
- [18-C M.R.S. 2-502](https://legislature.maine.gov/statutes/18-C/title18-Csec2-502.html): signing, witnesses and handwritten wills
- [18-C M.R.S. 2-503](https://legislature.maine.gov/statutes/18-C/title18-Csec2-503.html): self-proved wills
- [18-C M.R.S. 2-504](https://legislature.maine.gov/statutes/18-C/title18-Csec2-504.html): who may witness
- [18-C M.R.S. 3-1201](https://legislature.maine.gov/statutes/18-C/title18-Csec3-1201.html): small estates
- [Maine Revenue Services: estate tax](https://www.maine.gov/revenue/taxes/income-estate-tax/estate-tax-706me)

=== how-to-make-a-will-in-montana
title: How to make a will in Montana
category: State guides
date: 2026-12-13
summary: Montana will rules in plain English: two witnesses, handwritten wills, self-proved wills and small estate affidavits.
image: learn-state-montana
alt: Tovakin guide to making a will in Montana
cta: Start your Montana will free | will.html
---
A Montana will is valid without a lawyer if you are 18 or older and of sound mind, you sign it, and two witnesses sign within a reasonable time after seeing you sign or acknowledge it. Montana also accepts handwritten wills.

## Montana will rules at a glance

| Requirement | Montana rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older of sound mind | [MCA 72-2-521](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0050/section_0210/0720-0020-0050-0210.html) |
| Signing | You sign, or someone signs in your presence at your direction | [72-2-522](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0050/section_0220/0720-0020-0050-0220.html) |
| Witnesses | At least two, who each sign within a reasonable time after seeing you sign or acknowledge the will | [72-2-522](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0050/section_0220/0720-0020-0050-0220.html) |
| Notary | Not required. Used only to make the will self-proved | [72-2-524](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0050/section_0240/0720-0020-0050-0240.html) |
| Handwritten will | Valid without witnesses if the signature and main provisions are in your handwriting | [72-2-522](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0050/section_0220/0720-0020-0050-0220.html) |
| Gifts to a witness | An interested witness does not make the will or any gift invalid | [72-2-525](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0050/section_0250/0720-0020-0050-0250.html) |

## Who can make a will, and who can witness it

You can make a Montana will if you are 18 or older and of sound mind.

Sign the will, or have someone sign for you in your presence and at your direction. At least two witnesses must each see you sign, or hear you acknowledge your signature or the will, and then sign within a reasonable time. Anyone generally competent to testify can serve.

**Pick witnesses who get nothing under your will.** Montana does not void a gift to a witness, but witnesses who receive nothing make the will harder to challenge.

## What "self-proved" means

A self-proved will can be admitted to probate without anyone testifying about the signing. You and your witnesses sign acknowledgments and affidavits in front of a notary or another officer who can give oaths, who adds a certificate under seal. You can do this at the signing or any time later ([72-2-524](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0050/section_0240/0720-0020-0050-0240.html)).

**Tip:** Bring your witnesses and a notary together once, and do the signing and the self-proving at the same sitting.

## Handwritten wills in Montana

Montana accepts a holographic will, witnessed or not, if your signature and the will's main provisions are in your own handwriting ([72-2-522](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0050/section_0220/0720-0020-0050-0220.html)). Handwritten wills often leave out key details, so a typed, witnessed will is easier for your family to use.

## Probate and small estates

**Small estates.** If the probate estate is worth $100,000 or less after liens, a successor can collect property with an affidavit once 30 days have passed since the death ([72-3-1101](https://mca.legmt.gov/bills/mca/title_0720/chapter_0030/part_0110/section_0010/0720-0030-0110-0010.html)).

**Will or living trust in Montana?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Montana](learn.html#how-to-make-a-living-trust-in-montana).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign the will in front of both witnesses.
- Each witness signs the will.
- You and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Montana.

## Frequently asked questions

**Does a will have to be notarized in Montana?** No. A notary is needed only to make the will self-proved.

**How many witnesses does a Montana will need?** At least two.

**Is a handwritten will valid in Montana?** Yes, if your signature and the main provisions are in your own handwriting.

## More Montana guides

- [How to make a living trust in Montana](learn.html#how-to-make-a-living-trust-in-montana)
- [What happens if you die without a will in Montana](learn.html#what-happens-if-you-die-without-a-will-in-montana)
- [How to avoid probate in Montana](learn.html#how-to-avoid-probate-in-montana)

## Sources

- [MCA 72-2-521](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0050/section_0210/0720-0020-0050-0210.html): who may make a will
- [MCA 72-2-522](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0050/section_0220/0720-0020-0050-0220.html): signing, witnesses and handwritten wills
- [MCA 72-2-524](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0050/section_0240/0720-0020-0050-0240.html): self-proved wills
- [MCA 72-2-525](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0050/section_0250/0720-0020-0050-0250.html): who may witness
- [MCA 72-3-1101](https://mca.legmt.gov/bills/mca/title_0720/chapter_0030/part_0110/section_0010/0720-0030-0110-0010.html): small estates

=== how-to-make-a-will-in-delaware
title: How to make a will in Delaware
category: State guides
date: 2026-12-13
summary: Delaware will rules in plain English: two credible witnesses, no handwritten-will exception, self-proved wills and small estates.
image: learn-state-delaware
alt: Tovakin guide to making a will in Delaware
cta: Start your Delaware will free | will.html
---
A Delaware will is valid without a lawyer if you are 18 or older and of sound and disposing mind, you sign it, and two or more credible witnesses sign it in your presence. A will that does not follow these steps is void, so there is no handwritten-will shortcut.

## Delaware will rules at a glance

| Requirement | Delaware rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older of sound and disposing mind and memory | [12 Del. C. 201](https://delcode.delaware.gov/title12/c002/sc01/index.html) |
| Signing | You sign, or someone signs for you in your presence at your express direction | [12 Del. C. 202](https://delcode.delaware.gov/title12/c002/sc01/index.html) |
| Witnesses | Two or more credible witnesses, who sign in your presence | [12 Del. C. 202](https://delcode.delaware.gov/title12/c002/sc01/index.html) |
| Notary | Not required. Used only to make the will self-proved | [12 Del. C. 1305](https://delcode.delaware.gov/title12/c013/index.html) |
| Handwritten will | No exception. A will that is not signed and witnessed is void | [12 Del. C. 202](https://delcode.delaware.gov/title12/c002/sc01/index.html) |
| Gifts to a witness | An interested witness does not make the will or any provision invalid | [12 Del. C. 203](https://delcode.delaware.gov/title12/c002/sc01/index.html) |

## Who can make a will, and who can witness it

You can make a Delaware will if you are 18 or older and of sound and disposing mind and memory.

Sign the will, or have someone sign for you in your presence and at your express direction. Two or more credible witnesses then sign it in your presence. Anyone generally competent to testify can serve.

**Pick witnesses who get nothing under your will.** Delaware does not void a will because a witness inherits under it, but witnesses who receive nothing make the will harder to challenge.

## What "self-proved" means

A self-proved will is admitted to probate without any witness testifying, unless there is proof of fraud or forgery. You declare the will is yours and signed voluntarily, and your witnesses swear they signed as witnesses and that you appeared to be 18 or older, of sound mind and under no pressure. Everyone signs in front of a notary or another officer who can give oaths, who attaches a certificate under seal. You can do this at the signing or later ([12 Del. C. 1305](https://delcode.delaware.gov/title12/c013/index.html)).

**Tip:** Bring your witnesses and a notary together once, and do the signing and the self-proving at the same sitting.

## Handwritten wills in Delaware

Delaware has no exception for unwitnessed handwritten wills. A will that is not signed and witnessed as described above is void ([12 Del. C. 202](https://delcode.delaware.gov/title12/c002/sc01/index.html)).

## Probate and small estates

**Small estates.** If the person owned no Delaware real estate and the personal estate is worth $50,000 or less, not counting certain jointly owned property, a successor can use the small estate process once 30 days have passed since the death ([12 Del. C. 2306](https://delcode.delaware.gov/title12/c023/sc01/index.html)).

**Will or living trust in Delaware?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Delaware](learn.html#how-to-make-a-living-trust-in-delaware).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign the will in front of both witnesses.
- Each witness signs while you are present.
- You and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your executor can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Delaware.

## Frequently asked questions

**Does a will have to be notarized in Delaware?** No. A notary is needed only to make the will self-proved.

**How many witnesses does a Delaware will need?** Two or more credible witnesses, who sign in your presence.

**Is a handwritten will valid in Delaware?** Only if it is signed and witnessed like any other will.

## More Delaware guides

- [How to make a living trust in Delaware](learn.html#how-to-make-a-living-trust-in-delaware)
- [What happens if you die without a will in Delaware](learn.html#what-happens-if-you-die-without-a-will-in-delaware)
- [How to avoid probate in Delaware](learn.html#how-to-avoid-probate-in-delaware)

## Sources

- [12 Del. C. chapter 2, subchapter I](https://delcode.delaware.gov/title12/c002/sc01/index.html): sections 201 (who may make a will), 202 (signing and witnesses), 203 (who may witness)
- [12 Del. C. chapter 13](https://delcode.delaware.gov/title12/c013/index.html): section 1305 (self-proved wills)
- [12 Del. C. chapter 23, subchapter I](https://delcode.delaware.gov/title12/c023/sc01/index.html): section 2306 (small estates)

=== how-to-make-a-will-in-north-dakota
title: How to make a will in North Dakota
category: State guides
date: 2026-12-13
summary: North Dakota will rules in plain English: two witnesses or a notary, handwritten wills, self-proved wills and small estate affidavits.
image: learn-state-north-dakota
alt: Tovakin guide to making a will in North Dakota
cta: Start your North Dakota will free | will.html
---
A North Dakota will is valid without a lawyer if you are an adult of sound mind, you sign it, and either two witnesses sign it or you acknowledge it in front of a notary. That notary option is unusual, and North Dakota also accepts handwritten wills.

## North Dakota will rules at a glance

| Requirement | North Dakota rule | Law |
|---|---|---|
| Who can make a will | Any adult of sound mind | [N.D.C.C. 30.1-08-01](https://ndlegis.gov/cencode/t30-1c08.pdf) |
| Signing | You sign, or someone signs in your conscious presence at your direction | [30.1-08-02](https://ndlegis.gov/cencode/t30-1c08.pdf) |
| Witnesses or notary | Two witnesses who sign within a reasonable time, or your acknowledgment before a notary | [30.1-08-02](https://ndlegis.gov/cencode/t30-1c08.pdf) |
| Self-proving | Optional. You and your witnesses sign affidavits before a notary | [30.1-08-04](https://ndlegis.gov/cencode/t30-1c08.pdf) |
| Handwritten will | Valid without witnesses if the signature and main provisions are in your handwriting | [30.1-08-02](https://ndlegis.gov/cencode/t30-1c08.pdf) |
| Gifts to a witness | An interested witness does not make the will or any provision invalid | [30.1-08-05](https://ndlegis.gov/cencode/t30-1c08.pdf) |

## Who can make a will, and who can witness it

You can make a North Dakota will if you are an adult of sound mind.

Sign the will, or have someone sign for you in your conscious presence and at your direction. Then finish it one of two ways ([30.1-08-02](https://ndlegis.gov/cencode/t30-1c08.pdf)):

- **Two witnesses:** each sees you sign, or hears you acknowledge your signature or the will, and signs within a reasonable time.
- **A notary:** you acknowledge the will in front of a notary public or another officer who can take acknowledgments.

**Pick witnesses who get nothing under your will.** North Dakota does not void a gift to a witness, but witnesses who receive nothing make the will harder to challenge.

## What "self-proved" means

A witnessed will can also be made self-proved, so it can be admitted to probate without anyone testifying about the signing. You acknowledge the will and your witnesses sign affidavits in front of a notary or another officer who can give oaths, who attaches a certificate under seal. You can do this at the signing or any time later ([30.1-08-04](https://ndlegis.gov/cencode/t30-1c08.pdf)).

**Tip:** Using two witnesses and a self-proving affidavit at the same sitting gives your family the smoothest path through probate.

## Handwritten wills in North Dakota

North Dakota accepts a holographic will, witnessed or not, if your signature and the will's main provisions are in your own handwriting ([30.1-08-02](https://ndlegis.gov/cencode/t30-1c08.pdf)). Handwritten wills often leave out key details, so a typed, witnessed will is easier for your family to use.

## Probate and small estates

**Small estates.** If the estate is worth $100,000 or less after liens, a successor can collect personal property with an affidavit once 30 days have passed since the death ([30.1-23-01](https://ndlegis.gov/cencode/t30-1c23.pdf)).

**Will or living trust in North Dakota?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in North Dakota](learn.html#how-to-make-a-living-trust-in-north-dakota).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will, and book a notary for the same meeting.
- Sign the will in front of your witnesses.
- Each witness signs the will.
- You and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for North Dakota.

## Frequently asked questions

**Does a will have to be notarized in North Dakota?** No. You can use two witnesses instead. But acknowledging the will before a notary is also a valid way to sign it.

**How many witnesses does a North Dakota will need?** Two, unless you acknowledge the will before a notary instead.

**Is a handwritten will valid in North Dakota?** Yes, if your signature and the main provisions are in your own handwriting.

## More North Dakota guides

- [How to make a living trust in North Dakota](learn.html#how-to-make-a-living-trust-in-north-dakota)
- [What happens if you die without a will in North Dakota](learn.html#what-happens-if-you-die-without-a-will-in-north-dakota)
- [How to avoid probate in North Dakota](learn.html#how-to-avoid-probate-in-north-dakota)

## Sources

- [N.D.C.C. chapter 30.1-08](https://ndlegis.gov/cencode/t30-1c08.pdf): wills, sections 30.1-08-01 (who may make a will), 30.1-08-02 (signing, witnesses, notary and handwritten wills), 30.1-08-04 (self-proved wills), 30.1-08-05 (who may witness)
- [N.D.C.C. chapter 30.1-23](https://ndlegis.gov/cencode/t30-1c23.pdf): small estates, section 30.1-23-01

=== how-to-make-a-will-in-alaska
title: How to make a will in Alaska
category: State guides
date: 2026-12-13
summary: Alaska will rules in plain English: two witnesses, handwritten wills, self-proved wills and whether a living trust makes sense.
image: learn-state-alaska
alt: Tovakin guide to making a will in Alaska
cta: Start your Alaska will free | will.html
---
An Alaska will is valid without a lawyer if you are 18 or older and of sound mind, you sign it, and two witnesses sign within a reasonable time after seeing you sign or acknowledge it. Alaska also accepts handwritten wills.

## Alaska will rules at a glance

| Requirement | Alaska rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older of sound mind | [AS 13.12.501](https://www.akleg.gov/basis/statutes.asp#13.12.501) |
| Signing | You sign, or someone signs in your conscious presence at your direction | [AS 13.12.502](https://www.akleg.gov/basis/statutes.asp#13.12.502) |
| Witnesses | At least two, who each sign within a reasonable time after seeing you sign or acknowledge the will | [AS 13.12.502](https://www.akleg.gov/basis/statutes.asp#13.12.502) |
| Notary | Not required. Used only to make the will self-proved | [AS 13.12.504](https://www.akleg.gov/basis/statutes.asp#13.12.504) |
| Handwritten will | Valid without witnesses if the signature and main provisions are in your handwriting | [AS 13.12.502](https://www.akleg.gov/basis/statutes.asp#13.12.502) |
| Gifts to a witness | An interested witness does not make the will or any provision invalid | [AS 13.12.505](https://www.akleg.gov/basis/statutes.asp#13.12.505) |

## Who can make a will, and who can witness it

You can make an Alaska will if you are 18 or older and of sound mind.

Sign the will, or have someone sign for you in your conscious presence and at your direction. At least two witnesses must each see you sign, or hear you acknowledge your signature or the will, and then sign within a reasonable time. Anyone generally competent to be a witness can serve.

**Pick witnesses who get nothing under your will.** Alaska does not void a gift to a witness, but witnesses who receive nothing make the will harder to challenge.

## What "self-proved" means

A self-proved will can be admitted to probate without anyone testifying about the signing. You and your witnesses sign acknowledgments and affidavits in front of a notary or another officer who can give oaths, who adds a certificate under seal. You can do this at the signing or any time later ([AS 13.12.504](https://www.akleg.gov/basis/statutes.asp#13.12.504)).

**Tip:** Bring your witnesses and a notary together once, and do the signing and the self-proving at the same sitting.

## Handwritten wills in Alaska

Alaska accepts a holographic will, witnessed or not, if your signature and the will's main provisions are in your own handwriting ([AS 13.12.502](https://www.akleg.gov/basis/statutes.asp#13.12.502)). Handwritten wills often leave out key details, so a typed, witnessed will is easier for your family to use.

## Will or living trust in Alaska?

A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Alaska](learn.html#how-to-make-a-living-trust-in-alaska).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign the will in front of both witnesses.
- Each witness signs the will.
- You and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Alaska.

## Frequently asked questions

**Does a will have to be notarized in Alaska?** No. A notary is needed only to make the will self-proved.

**How many witnesses does an Alaska will need?** At least two.

**Is a handwritten will valid in Alaska?** Yes, if your signature and the main provisions are in your own handwriting.

## More Alaska guides

- [How to make a living trust in Alaska](learn.html#how-to-make-a-living-trust-in-alaska)
- [What happens if you die without a will in Alaska](learn.html#what-happens-if-you-die-without-a-will-in-alaska)
- [How to avoid probate in Alaska](learn.html#how-to-avoid-probate-in-alaska)

## Sources

- [AS 13.12.501](https://www.akleg.gov/basis/statutes.asp#13.12.501): who may make a will
- [AS 13.12.502](https://www.akleg.gov/basis/statutes.asp#13.12.502): signing, witnesses and handwritten wills
- [AS 13.12.504](https://www.akleg.gov/basis/statutes.asp#13.12.504): self-proved wills
- [AS 13.12.505](https://www.akleg.gov/basis/statutes.asp#13.12.505): who may witness

=== how-to-make-a-will-in-south-dakota
title: How to make a will in South Dakota
category: State guides
date: 2026-12-13
summary: South Dakota will rules in plain English: two witnesses, handwritten wills, self-proved wills and small estate affidavits.
image: learn-state-south-dakota
alt: Tovakin guide to making a will in South Dakota
cta: Start your South Dakota will free | will.html
---
A South Dakota will is valid without a lawyer if you are 18 or older and of sound mind, you sign it, and two witnesses see you sign or acknowledge it and sign in your presence. South Dakota also accepts handwritten wills.

## South Dakota will rules at a glance

| Requirement | South Dakota rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older of sound mind | [SDCL 29A-2-501](https://sdlegislature.gov/Statutes/29A-2-501) |
| Signing | You sign, or someone signs your name in your conscious presence at your direction | [29A-2-502](https://sdlegislature.gov/Statutes/29A-2-502) |
| Witnesses | Two or more, who saw you sign or acknowledge your signature, and sign in your presence | [29A-2-502](https://sdlegislature.gov/Statutes/29A-2-502) |
| Notary | Not required. Used only to make the will self-proved | [29A-2-504](https://sdlegislature.gov/Statutes/29A-2-504) |
| Handwritten will | Valid without witnesses if the signature and main provisions are in your handwriting | [29A-2-502](https://sdlegislature.gov/Statutes/29A-2-502) |
| Gifts to a witness | An interested witness does not make the will or any provision invalid | [29A-2-505](https://sdlegislature.gov/Statutes/29A-2-505) |

## Who can make a will, and who can witness it

You can make a South Dakota will if you are 18 or older and of sound mind.

Sign the will, or have someone sign your name in your conscious presence and at your direction. Two or more witnesses must see you sign or hear you acknowledge your signature, and they sign in your presence. Anyone generally competent to be a witness can serve.

**Pick witnesses who get nothing under your will.** South Dakota does not void a gift to a witness, but witnesses who receive nothing make the will harder to challenge.

## What "self-proved" means

A self-proved will can be admitted to probate without anyone testifying about the signing. You and your witnesses sign acknowledgments and affidavits in front of a notary or another officer who can give oaths, who adds a certificate under seal. You can do this at the signing or any time later ([29A-2-504](https://sdlegislature.gov/Statutes/29A-2-504)).

**Tip:** Bring your witnesses and a notary together once, and do the signing and the self-proving at the same sitting.

## Handwritten wills in South Dakota

South Dakota accepts a holographic will, witnessed or not, if your signature and the will's main provisions are in your own handwriting ([29A-2-502](https://sdlegislature.gov/Statutes/29A-2-502)). Handwritten wills often leave out key details, so a typed, witnessed will is easier for your family to use.

## Probate and small estates

**Small estates.** If the estate is worth $100,000 or less after liens, a successor can collect property with an affidavit once 30 days have passed since the death ([29A-3-1201](https://sdlegislature.gov/Statutes/29A-3-1201)).

**Will or living trust in South Dakota?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in South Dakota](learn.html#how-to-make-a-living-trust-in-south-dakota).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign the will in front of both witnesses.
- Each witness signs while you are present.
- You and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for South Dakota.

## Frequently asked questions

**Does a will have to be notarized in South Dakota?** No. A notary is needed only to make the will self-proved.

**How many witnesses does a South Dakota will need?** Two or more, who sign in your presence.

**Is a handwritten will valid in South Dakota?** Yes, if your signature and the main provisions are in your own handwriting.

## More South Dakota guides

- [How to make a living trust in South Dakota](learn.html#how-to-make-a-living-trust-in-south-dakota)
- [What happens if you die without a will in South Dakota](learn.html#what-happens-if-you-die-without-a-will-in-south-dakota)
- [How to avoid probate in South Dakota](learn.html#how-to-avoid-probate-in-south-dakota)

## Sources

- [SDCL 29A-2-501](https://sdlegislature.gov/Statutes/29A-2-501): who may make a will
- [SDCL 29A-2-502](https://sdlegislature.gov/Statutes/29A-2-502): signing, witnesses and handwritten wills
- [SDCL 29A-2-504](https://sdlegislature.gov/Statutes/29A-2-504): self-proved wills
- [SDCL 29A-2-505](https://sdlegislature.gov/Statutes/29A-2-505): who may witness
- [SDCL 29A-3-1201](https://sdlegislature.gov/Statutes/29A-3-1201): small estates

=== how-to-make-a-will-in-vermont
title: How to make a will in Vermont
category: State guides
date: 2026-12-13
summary: Vermont will rules in plain English: witnesses who sign in front of each other, no handwritten-will exception, self-proved wills, small estates and Vermont's estate tax.
image: learn-state-vermont
alt: Tovakin guide to making a will in Vermont
cta: Start your Vermont will free | will.html
---
A Vermont will is valid without a lawyer if you are 18 or older (or emancipated by a court) and of sound mind, and you sign it in front of two witnesses who then sign in front of you and each other. Vermont does not accept unwitnessed handwritten wills, and it has its own estate tax.

## Vermont will rules at a glance

| Requirement | Vermont rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older, or emancipated by court order, of sound mind | [14 V.S.A. 1](https://legislature.vermont.gov/statutes/section/14/001/00001) |
| Signing | You sign, or someone signs your name in your presence at your express direction, in front of the witnesses | [14 V.S.A. 5](https://legislature.vermont.gov/statutes/section/14/001/00005) |
| Witnesses | Two or more credible witnesses, who sign in your presence and each other's | [14 V.S.A. 5](https://legislature.vermont.gov/statutes/section/14/001/00005) |
| Notary | Not required. Used only to make the will self-proved | [14 V.S.A. 108](https://legislature.vermont.gov/statutes/section/14/003/00108) |
| Handwritten will | No special rule. It needs two witnesses | [14 V.S.A. 5](https://legislature.vermont.gov/statutes/section/14/001/00005) |
| Gifts to a witness | Voidable if the witness or their spouse inherits, unless two other competent witnesses signed | [14 V.S.A. 10](https://legislature.vermont.gov/statutes/section/14/001/00010) |

## Who can make a will, and who can witness it

You can make a Vermont will if you are 18 or older, or emancipated by court order, and of sound mind.

Vermont wants all three of you together. Sign the will in front of at least two credible witnesses, or have someone sign your name in your presence and at your express direction. The witnesses then sign in your presence and in each other's presence ([14 V.S.A. 5](https://legislature.vermont.gov/statutes/section/14/001/00005)).

**Pick witnesses who get nothing under your will.** If a witness or a witness's spouse receives a gift under the will, the gift can be voided unless two other competent witnesses also signed ([14 V.S.A. 10](https://legislature.vermont.gov/statutes/section/14/001/00010)).

## What "self-proved" means

A self-proved will skips the need for witness testimony about the signing. You and your witnesses swear in front of a notary or another official who can give oaths that you signed the will freely in front of both witnesses, that they signed in front of you and each other, and that you appeared to be an adult of sound mind and under no pressure ([14 V.S.A. 108](https://legislature.vermont.gov/statutes/section/14/003/00108)).

**Tip:** Bring your witnesses and a notary together once, and do the signing and the self-proving at the same sitting.

## Handwritten wills in Vermont

Vermont has no special rule for unwitnessed handwritten wills. A handwritten will needs two witnesses and the same signing steps as a typed one.

## Probate, small estates and estate tax

**Small estates.** An estate made up entirely of personal property worth $45,000 or less can use a simplified probate court process ([14 V.S.A. 1901](https://legislature.vermont.gov/statutes/section/14/081/01901)).

**Estate tax.** Vermont has its own estate tax. For deaths from 2021 on, an estate must file if it is worth more than $5,000,000 ([Vermont Department of Taxes](https://tax.vermont.gov/individuals/estate-tax)).

**Will or living trust in Vermont?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Vermont](learn.html#how-to-make-a-living-trust-in-vermont).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will, and whose spouses receive nothing either.
- If you want the will self-proved, book a notary for the same meeting.
- Sign the will while both witnesses watch.
- Each witness signs while you and the other witness watch.
- You and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your executor can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Vermont.

## Frequently asked questions

**Does a will have to be notarized in Vermont?** No. A notary is needed only to make the will self-proved.

**How many witnesses does a Vermont will need?** Two or more, who sign in front of you and each other.

**Is a handwritten will valid in Vermont?** Only if two people witness it like any other will.

**Does Vermont have an estate tax?** Yes. Estates worth more than $5,000,000 must file.

## More Vermont guides

- [How to make a living trust in Vermont](learn.html#how-to-make-a-living-trust-in-vermont)
- [What happens if you die without a will in Vermont](learn.html#what-happens-if-you-die-without-a-will-in-vermont)
- [How to avoid probate in Vermont](learn.html#how-to-avoid-probate-in-vermont)

## Sources

- [14 V.S.A. 1](https://legislature.vermont.gov/statutes/section/14/001/00001): who may make a will
- [14 V.S.A. 5](https://legislature.vermont.gov/statutes/section/14/001/00005): signing and witnesses
- [14 V.S.A. 10](https://legislature.vermont.gov/statutes/section/14/001/00010): witnesses who are beneficiaries
- [14 V.S.A. 108](https://legislature.vermont.gov/statutes/section/14/003/00108): self-proved wills
- [14 V.S.A. 1901](https://legislature.vermont.gov/statutes/section/14/081/01901): small estates
- [Vermont Department of Taxes: estate tax](https://tax.vermont.gov/individuals/estate-tax)

=== how-to-make-a-will-in-wyoming
title: How to make a will in Wyoming
category: State guides
date: 2026-12-13
summary: Wyoming will rules in plain English: two witnesses in person or by video, handwritten wills, self-proved wills and Wyoming's large small-estate limit.
image: learn-state-wyoming
alt: Tovakin guide to making a will in Wyoming
cta: Start your Wyoming will free | will.html
---
A Wyoming will is valid without a lawyer if you are an adult of sound mind, you sign it, and two competent witnesses witness it, in person or by live video. Wyoming also accepts a will written entirely in your own hand, and its small estate process covers estates up to $400,000.

## Wyoming will rules at a glance

| Requirement | Wyoming rule | Law |
|---|---|---|
| Who can make a will | Anyone of legal age and sound mind | [W.S. 2-6-101](https://wyoleg.gov/statutes/compress/title02.pdf) |
| Signing | You sign, or someone signs in your presence at your express direction | [W.S. 2-6-112](https://wyoleg.gov/statutes/compress/title02.pdf) |
| Witnesses | Two competent witnesses, in person or by real-time audio-video | [W.S. 2-6-112](https://wyoleg.gov/statutes/compress/title02.pdf) |
| Notary | Not required. Used only to make the will self-proved | [W.S. 2-6-114](https://wyoleg.gov/statutes/compress/title02.pdf) |
| Handwritten will | Valid without witnesses if entirely in your handwriting and signed by you | [W.S. 2-6-113](https://wyoleg.gov/statutes/compress/title02.pdf) |
| Gifts to a witness | A witness cannot benefit unless two disinterested witnesses signed. They keep up to their no-will share | [W.S. 2-6-112](https://wyoleg.gov/statutes/compress/title02.pdf) |

## Who can make a will, and who can witness it

You can make a Wyoming will if you are of legal age and sound mind.

Sign the will, or have someone sign for you in your presence and at your express direction, with two competent witnesses. Witnesses can attend by real-time audio-video if they can see and hear you, judge that you are competent and signing freely, and sign securely ([W.S. 2-6-112](https://wyoleg.gov/statutes/compress/title02.pdf)).

**Pick witnesses who get nothing under your will.** A witness cannot benefit from the will unless two other disinterested, competent witnesses signed. A witness who would have inherited without a will keeps up to that amount.

## What "self-proved" means

A self-proved will can be admitted to probate without anyone testifying about the signing. You and your witnesses sign acknowledgments and sworn affidavits in front of a notary or another officer who can give oaths, who attaches a certificate under seal. You can do this at the signing or any time later ([W.S. 2-6-114](https://wyoleg.gov/statutes/compress/title02.pdf)).

**Tip:** Bring your witnesses and a notary together once, and do the signing and the self-proving at the same sitting.

## Handwritten wills in Wyoming

Wyoming accepts a holographic will that is entirely in your own handwriting and signed by you, with no witnesses ([W.S. 2-6-113](https://wyoleg.gov/statutes/compress/title02.pdf)). Any typed or printed words can cause problems, and handwritten wills often leave out key details, so a typed, witnessed will is easier for your family to use.

## Probate and small estates

**Small estates.** If the Wyoming estate is worth $400,000 or less after debts, heirs can collect it with an affidavit or summary distribution once 30 days have passed since the death ([W.S. 2-1-201](https://wyoleg.gov/statutes/compress/title02.pdf), [Wyoming Courts](https://www.wyocourts.gov/legal-help-by-topic/small-estates-summary-distribution/)).

**Will or living trust in Wyoming?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Wyoming](learn.html#how-to-make-a-living-trust-in-wyoming).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign the will with both witnesses present, in person or by live video.
- Each witness signs the will.
- You and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Wyoming.

## Frequently asked questions

**Does a will have to be notarized in Wyoming?** No. A notary is needed only to make the will self-proved.

**Can my witnesses attend by video?** Yes, if they can see and hear you in real time and sign securely.

**Is a handwritten will valid in Wyoming?** Yes, if it is entirely in your handwriting and signed by you.

## More Wyoming guides

- [How to make a living trust in Wyoming](learn.html#how-to-make-a-living-trust-in-wyoming)
- [What happens if you die without a will in Wyoming](learn.html#what-happens-if-you-die-without-a-will-in-wyoming)
- [How to avoid probate in Wyoming](learn.html#how-to-avoid-probate-in-wyoming)

## Sources

- [Wyoming Statutes Title 2](https://wyoleg.gov/statutes/compress/title02.pdf): sections 2-6-101 (who may make a will), 2-6-112 (signing and witnesses), 2-6-113 (handwritten wills), 2-6-114 (self-proved wills), 2-1-201 (small estates)
- [Wyoming Courts: small estates](https://www.wyocourts.gov/legal-help-by-topic/small-estates-summary-distribution/)

=== how-to-make-a-will-in-district-of-columbia
title: How to make a will in Washington, DC
category: State guides
date: 2026-12-13
summary: DC will rules in plain English: two credible witnesses, no handwritten-will exception, gifts to witnesses and small estates.
image: learn-state-district-of-columbia
alt: Tovakin guide to making a will in Washington, DC
cta: Start your DC will free | will.html
---
A District of Columbia will is valid without a lawyer if you are 18 or older and of sound and disposing mind, you sign it, and at least two credible witnesses sign it in your presence. A will that does not follow these steps is void.

## DC will rules at a glance

| Requirement | DC rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older of sound and disposing mind | [D.C. Code 18-102](https://code.dccouncil.gov/us/dc/council/code/sections/18-102) |
| Signing | You sign, or someone signs for you in your presence at your express direction | [D.C. Code 18-103](https://code.dccouncil.gov/us/dc/council/code/sections/18-103) |
| Witnesses | At least two credible witnesses, who sign in your presence | [D.C. Code 18-103](https://code.dccouncil.gov/us/dc/council/code/sections/18-103) |
| Handwritten will | No exception. A will that is not signed and witnessed is void | [D.C. Code 18-103](https://code.dccouncil.gov/us/dc/council/code/sections/18-103) |
| Gifts to a witness | Void, except the witness keeps up to their no-will share | [D.C. Code 18-104](https://code.dccouncil.gov/us/dc/council/code/sections/18-104) |

## Who can make a will, and who can witness it

You can make a DC will if you are 18 or older and of sound and disposing mind when you sign it.

Sign the will, or have someone sign for you in your presence and at your express direction. At least two credible witnesses then sign it in your presence ([D.C. Code 18-103](https://code.dccouncil.gov/us/dc/council/code/sections/18-103)).

**Pick witnesses who get nothing under your will.** A gift to a witness is void. A witness who would have inherited without a will keeps only up to that amount, though they can still testify about the signing ([D.C. Code 18-104](https://code.dccouncil.gov/us/dc/council/code/sections/18-104)).

## Handwritten wills in DC

DC has no exception for unwitnessed handwritten wills. A handwritten will must be signed and witnessed like any other, or it is void.

## Probate and small estates

**Small estates.** If the property subject to administration in DC is worth $80,000 or less, it can be handled as a small estate ([D.C. Code 20-351](https://code.dccouncil.gov/us/dc/council/code/sections/20-351)).

**Will or living trust in DC?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in DC](learn.html#how-to-make-a-living-trust-in-district-of-columbia).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- Sign the will in front of both witnesses.
- Each witness signs while you are present.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for DC.

## Frequently asked questions

**Does a will have to be notarized in DC?** No. DC requires two credible witnesses, not a notary.

**How many witnesses does a DC will need?** At least two, who sign in your presence.

**Is a handwritten will valid in DC?** Only if it is signed and witnessed like any other will.

## More Washington, DC guides

- [How to make a living trust in Washington, DC](learn.html#how-to-make-a-living-trust-in-district-of-columbia)
- [What happens if you die without a will in Washington, DC](learn.html#what-happens-if-you-die-without-a-will-in-district-of-columbia)
- [How to avoid probate in Washington, DC](learn.html#how-to-avoid-probate-in-district-of-columbia)

## Sources

- [D.C. Code 18-102](https://code.dccouncil.gov/us/dc/council/code/sections/18-102): who may make a will
- [D.C. Code 18-103](https://code.dccouncil.gov/us/dc/council/code/sections/18-103): signing and witnesses
- [D.C. Code 18-104](https://code.dccouncil.gov/us/dc/council/code/sections/18-104): witnesses who are beneficiaries
- [D.C. Code 20-351](https://code.dccouncil.gov/us/dc/council/code/sections/20-351): small estates

=== how-to-make-a-living-trust-in-texas
title: How to make a living trust in Texas
category: Trust guides
date: 2026-12-14
summary: Texas living trust rules in plain English: signing, moving your home in, keeping your homestead exemption, and showing banks your trust.
image: learn-trust-texas
alt: Tovakin guide to making a living trust in Texas
cta: Start your Texas living trust | trust.html
---
A Texas living trust is valid if its terms are in writing and signed by you. Texas law does not require the trust document to be notarized or witnessed. The deed that moves your home into the trust does need a notary, and it must be recorded with the county.

## Texas living trust rules at a glance

| Question | Texas rule | Law |
|---|---|---|
| What makes it valid | Written terms signed by you, the person creating the trust | [Prop. Code 112.004](https://statutes.capitol.texas.gov/docviewer/?docName=PR.112.htm) |
| Notary or witnesses for the trust | Not required by Texas law | [Prop. Code 112.004](https://statutes.capitol.texas.gov/docviewer/?docName=PR.112.htm) |
| Can you change or cancel it | Yes, unless the trust says it is irrevocable | [Prop. Code 112.051](https://statutes.capitol.texas.gov/docviewer/?docName=PR.112.htm) |
| Moving your home in | A new deed, notarized and recorded with the county clerk | [Prop. Code 12.001](https://statutes.capitol.texas.gov/docviewer/?docName=PR.12.htm) |
| Homestead exemption | Kept if the trust gives you the right to live in the home | [Tax Code 11.13(j)](https://statutes.capitol.texas.gov/docviewer/?docName=TX.11.htm) |
| Proving the trust to a bank | A short certification of trust instead of the whole document | [Prop. Code 114.086](https://statutes.capitol.texas.gov/docviewer/?docName=PR.114.htm) |
| State estate tax | None | |

## Signing your Texas trust

Texas enforces a trust of real estate or personal property when there is written evidence of its terms bearing your signature ([Prop. Code 112.004](https://statutes.capitol.texas.gov/docviewer/?docName=PR.112.htm)). No notary or witnesses are required for the trust itself. Many people sign in front of a notary anyway, because banks and title companies are used to seeing a notarized trust.

A Texas trust can be revoked by the person who created it unless the trust says it is irrevocable ([Prop. Code 112.051](https://statutes.capitol.texas.gov/docviewer/?docName=PR.112.htm)). A revocable living trust lets you change it as your life changes.

## Moving your home into the trust

A trust only controls property that is actually in it. To move your Texas home in, you sign a new deed from yourself to yourself as trustee. The deed must be acknowledged before a notary to be recorded ([Prop. Code 12.001](https://statutes.capitol.texas.gov/docviewer/?docName=PR.12.htm)), and then recorded with the county clerk where the home is. Texas has no real estate transfer tax.

**Your homestead exemption.** A home held in a trust can keep its residence homestead exemption when the trust is a qualifying trust. That means the trust document gives you the right to live in the home as your principal residence rent-free, apart from taxes and certain costs, and the trust acquired the home by a recorded deed ([Tax Code 11.13(j)](https://statutes.capitol.texas.gov/docviewer/?docName=TX.11.htm)).

**Community property.** Texas is a [community property state](learn.html#community-property-states). Married couples often use a joint trust so both halves of their community property are covered.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings such as furniture and jewelry are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust) for each kind of property.

## Showing banks your trust

You don't have to hand over your whole trust. Texas lets a trustee give a short certification of trust that confirms the trust exists and who can act for it, without revealing who inherits ([Prop. Code 114.086](https://statutes.capitol.texas.gov/docviewer/?docName=PR.114.htm)).

## Do you need a living trust in Texas?

Texas probate is simpler than in many states, especially with an independent executor. A funded living trust can still skip probate entirely, keep your plan out of the public court file, let someone you chose step in if you can't manage your affairs, and avoid a second probate for property in another state. If a will is enough for you, see [how to make a will in Texas](learn.html#how-to-make-a-will-in-texas).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust. A notary is optional in Texas but often helpful.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Does a living trust have to be notarized in Texas?** No. Texas requires written terms signed by you. The deed for your home does need a notary.

**Will I lose my homestead exemption if I put my house in a trust?** Not if the trust is a qualifying trust that gives you the right to live in the home.

**Can I change my Texas living trust later?** Yes, unless the trust says it is irrevocable.

**Does Texas have an estate tax?** No.

## More Texas guides

- [How to make a will in Texas](learn.html#how-to-make-a-will-in-texas)
- [What happens if you die without a will in Texas](learn.html#what-happens-if-you-die-without-a-will-in-texas)
- [How to avoid probate in Texas](learn.html#how-to-avoid-probate-in-texas)

## Sources

- [Texas Property Code chapter 112](https://statutes.capitol.texas.gov/docviewer/?docName=PR.112.htm): sections 112.004 (written terms) and 112.051 (revoking a trust)
- [Texas Property Code chapter 114](https://statutes.capitol.texas.gov/docviewer/?docName=PR.114.htm): section 114.086 (certification of trust)
- [Texas Property Code chapter 12](https://statutes.capitol.texas.gov/docviewer/?docName=PR.12.htm): section 12.001 (recording deeds)
- [Texas Tax Code chapter 11](https://statutes.capitol.texas.gov/docviewer/?docName=TX.11.htm): section 11.13(j) (homestead held in a trust)

=== how-to-make-a-living-trust-in-new-york
title: How to make a living trust in New York
category: Trust guides
date: 2026-12-14
summary: New York living trust rules in plain English: signing with a notary or two witnesses, why it must say "revocable," funding rules and estate tax.
image: learn-trust-new-york
alt: Tovakin guide to making a living trust in New York
cta: Start your New York living trust | trust.html
---
A New York living trust must be in writing and either notarized or signed in front of two witnesses. New York has two rules that catch people out: a trust is irrevocable unless it says it is revocable, and it only covers property actually transferred into it.

## New York living trust rules at a glance

| Question | New York rule | Law |
|---|---|---|
| Writing | Every lifetime trust must be in writing | [EPTL 7-1.17](https://www.nysenate.gov/legislation/laws/EPT/7-1.17) |
| Signing | Signed and acknowledged (notarized) by you and at least one trustee, or signed in front of two witnesses | [EPTL 7-1.17](https://www.nysenate.gov/legislation/laws/EPT/7-1.17) |
| Can you change or cancel it | Only if the trust expressly says it is revocable | [EPTL 7-1.16](https://www.nysenate.gov/legislation/laws/EPT/7-1.16) |
| Changes later | In writing, signed with the same formalities unless the trust says otherwise | [EPTL 7-1.17](https://www.nysenate.gov/legislation/laws/EPT/7-1.17) |
| What it covers | Only assets actually transferred to it | [EPTL 7-1.18](https://www.nysenate.gov/legislation/laws/EPT/7-1.18) |
| State estate tax | Yes, for estates over $7,350,000 for deaths in 2026 | [NY Tax Department](https://www.tax.ny.gov/pit/estate/etidx.htm) |

## Signing your New York trust

Every lifetime trust in New York must be in writing. You sign it and acknowledge it before a notary, the same way a deed is acknowledged for recording. If you are not the only trustee, at least one trustee also signs and acknowledges it. Instead of a notary, you can sign in front of two witnesses who also sign ([EPTL 7-1.17](https://www.nysenate.gov/legislation/laws/EPT/7-1.17)).

**Make sure it says "revocable."** In New York, a lifetime trust is irrevocable unless it expressly says it is revocable ([EPTL 7-1.16](https://www.nysenate.gov/legislation/laws/EPT/7-1.16)).

## The New York notary certificate

Because a New York trust is acknowledged the way a deed is, the notary's certificate follows New York's uniform acknowledgment form ([Real Property Law 309-a](https://www.nysenate.gov/legislation/laws/RPP/309-A)). It should read substantially like this:

**State of New York ) ss.: County of ____________ )**

"On the ____ day of ____________ in the year 20____, before me, the undersigned, personally appeared ____________, personally known to me or proved to me on the basis of satisfactory evidence to be the individual(s) whose name(s) is (are) subscribed to the within instrument and acknowledged to me that he/she/they executed the same in his/her/their capacity(ies), and that by his/her/their signature(s) on the instrument, the individual(s), or the person upon behalf of which the individual(s) acted, executed the instrument."

Below their signature, the notary must print, type or stamp in black ink ([Executive Law 137](https://www.nysenate.gov/legislation/laws/EXC/137)):

- Their name
- The words "Notary Public State of New York"
- The county where they originally qualified
- The date their commission expires
- In New York City counties, their official number

Tovakin's New York living trust includes this notary certificate, with blanks the notary fills in at your signing. In Tovakin's trust you are the first trustee yourself, so no separate trustee signature is needed.

## Changing or revoking the trust

A change or revocation must be in writing, signed by the person the trust authorizes, and acknowledged or witnessed the same way as the original, unless the trust says otherwise. If you are not the sole trustee, give written notice to another trustee ([EPTL 7-1.17](https://www.nysenate.gov/legislation/laws/EPT/7-1.17)). New York also lets you change a revocable trust through your will, if the will expressly refers to the trust ([EPTL 7-1.16](https://www.nysenate.gov/legislation/laws/EPT/7-1.16)).

## Funding: New York's strict rule

A New York trust is valid only as to the assets transferred into it. Simply listing an asset in the trust document is not enough ([EPTL 7-1.18](https://www.nysenate.gov/legislation/laws/EPT/7-1.18)):

- **Real estate:** record a new deed into the trust with the county clerk (in New York City, the City Register).
- **Bank, brokerage, stocks and bonds:** re-register them in the trust's or trustee's name.
- **Other property:** sign a written assignment that describes each item specifically.

See [how to fund a living trust](learn.html#how-to-fund-a-living-trust) for each kind of property.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Estate tax

New York has its own estate tax. For deaths in 2026, an estate must file if the federal gross estate plus certain gifts is more than $7,350,000 ([NY Tax Department](https://www.tax.ny.gov/pit/estate/etidx.htm)). A revocable living trust on its own does not reduce estate tax, because you still control the property.

## Do you need a living trust in New York?

A will goes through Surrogate's Court after you die. A funded living trust generally skips that, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. It also avoids a second probate for property in another state. If a will is enough for you, see [how to make a will in New York](learn.html#how-to-make-a-will-in-new-york).

## Checklist

- Make sure the trust says it is revocable.
- Sign it in front of a notary, or in front of two witnesses who also sign.
- Record a deed for any New York real estate.
- Re-register accounts in the trust's name.
- Sign a written assignment that describes your other property.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Does a living trust have to be notarized in New York?** It must be notarized or signed in front of two witnesses. A notarized trust uses New York's uniform acknowledgment form.

**Is a New York trust revocable automatically?** No. It is irrevocable unless it expressly says it is revocable.

**Is listing my house in the trust enough?** No. New York requires a recorded deed into the trust.

**Does a living trust avoid New York estate tax?** No. A revocable trust doesn't reduce estate tax on its own.

## More New York guides

- [How to make a will in New York](learn.html#how-to-make-a-will-in-new-york)
- [What happens if you die without a will in New York](learn.html#what-happens-if-you-die-without-a-will-in-new-york)
- [How to avoid probate in New York](learn.html#how-to-avoid-probate-in-new-york)

## Sources

- [EPTL 7-1.16](https://www.nysenate.gov/legislation/laws/EPT/7-1.16): trusts are irrevocable unless they say otherwise
- [EPTL 7-1.17](https://www.nysenate.gov/legislation/laws/EPT/7-1.17): signing, changing and revoking a lifetime trust
- [EPTL 7-1.18](https://www.nysenate.gov/legislation/laws/EPT/7-1.18): funding a lifetime trust
- [New York Real Property Law 309-a](https://www.nysenate.gov/legislation/laws/RPP/309-A): the acknowledgment form
- [New York Executive Law 137](https://www.nysenate.gov/legislation/laws/EXC/137): what the notary prints or stamps
- [New York Department of Taxation and Finance: estate tax](https://www.tax.ny.gov/pit/estate/etidx.htm)

=== how-to-make-a-living-trust-in-michigan
title: How to make a living trust in Michigan
category: Trust guides
date: 2026-12-14
summary: Michigan living trust rules in plain English: capacity, changing your trust, moving your home in without uncapping its taxable value, and certificates of trust.
image: learn-trust-michigan
alt: Tovakin guide to making a living trust in Michigan
cta: Start your Michigan living trust | trust.html
---
A Michigan living trust needs the same mental capacity as a will, and it is revocable unless it says otherwise. Moving your home into a trust for yourself or your spouse generally doesn't uncap its taxable value, which is one of the most common worries people have.

## Michigan living trust rules at a glance

| Question | Michigan rule | Law |
|---|---|---|
| Capacity | The same capacity needed to make a will | [MCL 700.7601](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-7601) |
| What makes it valid | Intent, a definite beneficiary, and a trustee with duties | [MCL 700.7402](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-7402) |
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [MCL 700.7602](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-7602) |
| Moving your home in | Not a transfer of ownership when you or your spouse are the only current beneficiaries | [MCL 211.27a](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-211-27a) |
| Proving the trust to a bank | A certificate of trust, signed as an affidavit | [MCL 700.7913](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-7913) |
| State estate tax | None | |

## Creating your Michigan trust

You need the same mental capacity to create or change a revocable trust as to make a will ([MCL 700.7601](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-7601)). A trust is created when you show the intent to create it, it has a definite beneficiary, and the trustee has duties to perform. The same person cannot be both the sole trustee and the sole beneficiary ([MCL 700.7402](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-7402)). Most people sign in front of a notary so banks and title companies accept it easily.

## Changing or revoking the trust

A Michigan trust made on or after April 1, 2010 is revocable unless it expressly says it is irrevocable. You can change or revoke it the way the trust says, or, if it names no exclusive method, with another writing that clearly shows your intent ([MCL 700.7602](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-7602)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the county register of deeds.

**Your taxable value.** Michigan caps how fast a home's taxable value can rise until it changes hands. A deed into a trust is not a transfer of ownership when you, your spouse or both make the transfer and the trust's only current beneficiaries are you, your spouse or both. That means the move does not uncap your taxable value ([MCL 211.27a](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-211-27a)).

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of a copy of your trust, a trustee can give a certificate of trust in the form of an affidavit. It names the trust and trustees and confirms their powers without revealing who inherits. Someone who demands the whole trust anyway, when no law requires it, can be made to pay damages and legal fees ([MCL 700.7913](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-7913)).

## Do you need a living trust in Michigan?

A will goes through probate court after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Michigan](learn.html#how-to-make-a-will-in-michigan).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Will putting my house in a trust uncap my property taxes in Michigan?** Not when you or your spouse are the trust's only current beneficiaries.

**Can I change my Michigan living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certificate of trust is enough in most cases.

**Does Michigan have an estate tax?** No.

## More Michigan guides

- [How to make a will in Michigan](learn.html#how-to-make-a-will-in-michigan)
- [What happens if you die without a will in Michigan](learn.html#what-happens-if-you-die-without-a-will-in-michigan)
- [How to avoid probate in Michigan](learn.html#how-to-avoid-probate-in-michigan)

## Sources

- [MCL 700.7402](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-7402): requirements for creating a trust
- [MCL 700.7601](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-7601): capacity for a revocable trust
- [MCL 700.7602](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-7602): revoking or amending a trust
- [MCL 700.7913](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-7913): certificate of trust
- [MCL 211.27a](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-211-27a): transfers that don't uncap taxable value

=== how-to-make-a-living-trust-in-virginia
title: How to make a living trust in Virginia
category: Trust guides
date: 2026-12-14
summary: Virginia living trust rules in plain English: changing your trust, moving your home in, certifications of trust and whether you need one.
image: learn-trust-virginia
alt: Tovakin guide to making a living trust in Virginia
cta: Start your Virginia living trust | trust.html
---
A Virginia living trust is revocable unless it expressly says otherwise, so you can change it as your life changes. Like any living trust, it only controls property you actually move into it.

## Virginia living trust rules at a glance

| Question | Virginia rule | Law |
|---|---|---|
| How a trust is created | By transferring property to a trustee, or declaring that you hold it as trustee | [Va. Code 64.2-719](https://law.lis.virginia.gov/vacode/title64.2/chapter7/section64.2-719/) |
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [Va. Code 64.2-751](https://law.lis.virginia.gov/vacode/title64.2/chapter7/section64.2-751/) |
| How to change it | The way the trust says, or any method that clearly shows your intent | [Va. Code 64.2-751](https://law.lis.virginia.gov/vacode/title64.2/chapter7/section64.2-751/) |
| Moving your home in | A new deed recorded with the circuit court clerk | |
| Proving the trust to a bank | A certification of trust | [Va. Code 64.2-804](https://law.lis.virginia.gov/vacode/title64.2/chapter7/section64.2-804/) |
| State estate tax | None | |

## Creating your Virginia trust

A trust can be created by transferring property to a trustee, or by declaring that you hold your own property as trustee ([Va. Code 64.2-719](https://law.lis.virginia.gov/vacode/title64.2/chapter7/section64.2-719/)). A revocable living trust usually does the second: you are the first trustee and keep managing your property. Most people sign in front of a notary so banks and title companies accept it easily.

## Changing or revoking the trust

A Virginia trust can be revoked or amended unless its terms expressly say it is irrevocable. You change it the way the trust says, or, if it names no method, by any method that shows clear and convincing evidence of your intent ([Va. Code 64.2-751](https://law.lis.virginia.gov/vacode/title64.2/chapter7/section64.2-751/)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee, and record it with the clerk of the circuit court for the city or county where the home is. Ask the clerk's office about any recording fees and forms before you file.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists and who can act for it, without revealing who inherits ([Va. Code 64.2-804](https://law.lis.virginia.gov/vacode/title64.2/chapter7/section64.2-804/)).

## Do you need a living trust in Virginia?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. It also avoids a second probate for property in another state. If a will is enough for you, see [how to make a will in Virginia](learn.html#how-to-make-a-will-in-virginia).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Virginia living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does Virginia have an estate tax?** No.

## More Virginia guides

- [How to make a will in Virginia](learn.html#how-to-make-a-will-in-virginia)
- [What happens if you die without a will in Virginia](learn.html#what-happens-if-you-die-without-a-will-in-virginia)
- [How to avoid probate in Virginia](learn.html#how-to-avoid-probate-in-virginia)

## Sources

- [Code of Virginia 64.2-719](https://law.lis.virginia.gov/vacode/title64.2/chapter7/section64.2-719/): how a trust is created
- [Code of Virginia 64.2-751](https://law.lis.virginia.gov/vacode/title64.2/chapter7/section64.2-751/): revoking or amending a revocable trust
- [Code of Virginia 64.2-804](https://law.lis.virginia.gov/vacode/title64.2/chapter7/section64.2-804/): certification of trust

=== how-to-make-a-living-trust-in-washington
title: How to make a living trust in Washington
place: Washington
category: Trust guides
date: 2026-12-14
summary: Washington living trust rules in plain English: why it must say "revocable," moving your home in without excise tax, community property and estate tax.
image: learn-trust-washington
alt: Tovakin guide to making a living trust in Washington
cta: Start your Washington living trust | trust.html
---
A Washington living trust must expressly say it is revocable, or you can't change or cancel it. Moving your home into a revocable trust is exempt from real estate excise tax, and Washington's own estate tax applies to estates over $3 million.

## Washington living trust rules at a glance

| Question | Washington rule | Law |
|---|---|---|
| How a trust is created | By transferring property to a trustee, or declaring that you hold it as trustee | [RCW 11.98.008](https://app.leg.wa.gov/rcw/default.aspx?cite=11.98.008) |
| Can you change or cancel it | Only if the trust expressly says it is revocable | [RCW 11.103.030](https://app.leg.wa.gov/rcw/default.aspx?cite=11.103.030) |
| How to change it | The way the trust says, a later will that refers to it, or a signed writing | [RCW 11.103.030](https://app.leg.wa.gov/rcw/default.aspx?cite=11.103.030) |
| Moving your home in | Exempt from real estate excise tax | [WAC 458-61A-211](https://app.leg.wa.gov/wac/default.aspx?cite=458-61A-211) |
| Proving the trust to a bank | A certification of trust | [RCW 11.98.075](https://app.leg.wa.gov/rcw/default.aspx?cite=11.98.075) |
| State estate tax | Yes, for estates over $3,000,000 for deaths from July 1, 2025 | [WA Department of Revenue](https://dor.wa.gov/taxes-rates/other-taxes/estate-tax-tables) |

## Creating your Washington trust

A trust can be created by transferring property to a trustee, or by declaring that you hold your own property as trustee ([RCW 11.98.008](https://app.leg.wa.gov/rcw/default.aspx?cite=11.98.008)). Most people sign in front of a notary so banks and title companies accept it easily.

**Make sure it says "revocable."** In Washington, you can't revoke or amend a trust unless its terms expressly say it is revocable ([RCW 11.103.030](https://app.leg.wa.gov/rcw/default.aspx?cite=11.103.030)).

## Changing or revoking the trust

You can change or revoke a revocable trust the way the trust says. If the trust names no exclusive method, you can also use a later will or codicil that expressly refers to the trust, or a written document you sign that shows your intent ([RCW 11.103.030](https://app.leg.wa.gov/rcw/default.aspx?cite=11.103.030)).

**Joint trusts and community property.** Washington is a [community property state](learn.html#community-property-states). In a joint trust, either spouse or domestic partner can revoke as to community property, but changes need both. Married couples here also have another tool, the [community property agreement](learn.html#washington-community-property-agreements).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the county auditor. A transfer into any revocable trust is a change in form only, so it is exempt from real estate excise tax ([WAC 458-61A-211](https://app.leg.wa.gov/wac/default.aspx?cite=458-61A-211)). You still file the excise tax affidavit claiming the exemption.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee or the trust's attorney can give a certification of trust. It confirms the trust exists, who the trustee is and whether it is revocable, without revealing who inherits. Someone who demands the full trust in bad faith can be liable for damages and attorney fees ([RCW 11.98.075](https://app.leg.wa.gov/rcw/default.aspx?cite=11.98.075)).

## Estate tax

Washington has its own estate tax. For deaths from July 1, 2025 on, the exclusion amount is $3,000,000 ([Washington Department of Revenue](https://dor.wa.gov/taxes-rates/other-taxes/estate-tax-tables)). A revocable living trust on its own does not reduce estate tax, because you still control the property.

## Do you need a living trust in Washington?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Washington](learn.html#how-to-make-a-will-in-washington).

## Checklist

- Make sure the trust says it is revocable.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust, with the excise tax affidavit.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Is a Washington trust revocable automatically?** No. It must expressly say it is revocable.

**Do I pay excise tax to put my house in a trust?** No. A transfer into a revocable trust is exempt.

**Does a living trust avoid Washington estate tax?** No. A revocable trust doesn't reduce estate tax on its own.

## More Washington guides

- [How to make a will in Washington](learn.html#how-to-make-a-will-in-washington)
- [What happens if you die without a will in Washington](learn.html#what-happens-if-you-die-without-a-will-in-washington)
- [How to avoid probate in Washington](learn.html#how-to-avoid-probate-in-washington)

## Sources

- [RCW 11.98.008](https://app.leg.wa.gov/rcw/default.aspx?cite=11.98.008): how a trust is created
- [RCW 11.98.075](https://app.leg.wa.gov/rcw/default.aspx?cite=11.98.075): certification of trust
- [RCW 11.103.030](https://app.leg.wa.gov/rcw/default.aspx?cite=11.103.030): revoking or amending a trust
- [WAC 458-61A-211](https://app.leg.wa.gov/wac/default.aspx?cite=458-61A-211): transfers into a revocable trust
- [Washington Department of Revenue: estate tax tables](https://dor.wa.gov/taxes-rates/other-taxes/estate-tax-tables)

=== how-to-make-a-living-trust-in-tennessee
title: How to make a living trust in Tennessee
category: Trust guides
date: 2026-12-14
summary: Tennessee living trust rules in plain English: changing your trust, moving your home in, certifications of trust and Tennessee's lack of a death tax.
image: learn-trust-tennessee
alt: Tovakin guide to making a living trust in Tennessee
cta: Start your Tennessee living trust | trust.html
---
A Tennessee living trust is revocable unless it expressly says otherwise, so you can change it as your life changes. Like any living trust, it only controls property you actually move into it.

## Tennessee living trust rules at a glance

| Question | Tennessee rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [Tenn. Code 35-15-602](https://law.justia.com/codes/tennessee/title-35/chapter-15/part-6/section-35-15-602/) |
| How to change it | The way the trust says, a later will that refers to it, or any method that clearly shows your intent | [Tenn. Code 35-15-602](https://law.justia.com/codes/tennessee/title-35/chapter-15/part-6/section-35-15-602/) |
| Moving your home in | A new deed recorded with the county register of deeds | |
| Proving the trust to a bank | A certification of trust, signed by the trustee and notarized | [Tenn. Code 35-15-1013](https://law.justia.com/codes/tennessee/title-35/chapter-15/part-10/section-35-15-1013/) |
| State death tax | None for deaths in 2016 and later | [TN Department of Revenue](https://revenue.support.tn.gov/hc/en-us/articles/360057124512-IT-1-Inheritance-Tax-Repealed) |

## Signing your Tennessee trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A Tennessee trust made on or after July 1, 2004 can be revoked or amended unless its terms expressly say it is irrevocable ([Tenn. Code 35-15-602](https://law.justia.com/codes/tennessee/title-35/chapter-15/part-6/section-35-15-602/)).

## Changing or revoking the trust

You can change or revoke the trust the way it says. If it names no exclusive method, you can also use a later will or codicil that expressly refers to the trust, or any other method that shows clear and convincing evidence of your intent ([Tenn. Code 35-15-602](https://law.justia.com/codes/tennessee/title-35/chapter-15/part-6/section-35-15-602/)). In a joint trust, each spouse can revoke or amend the part they contributed.

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the register of deeds in the county where the home is. Ask the register's office about recording fees and forms before you file.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, the trustee can give a certification of trust. It confirms the trust exists, who the trustees and successor trustees are, and whether it can be revoked, without revealing who inherits. The trustee signs it in front of a notary, and people who rely on it in good faith are protected ([Tenn. Code 35-15-1013](https://law.justia.com/codes/tennessee/title-35/chapter-15/part-10/section-35-15-1013/)).

## Do you need a living trust in Tennessee?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. It also avoids a second probate for property in another state. If a will is enough for you, see [how to make a will in Tennessee](learn.html#how-to-make-a-will-in-tennessee).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Tennessee living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A notarized certification of trust is usually enough.

**Does Tennessee have an estate or inheritance tax?** No. Tennessee's inheritance tax ended for deaths in 2016 and later.

## More Tennessee guides

- [How to make a will in Tennessee](learn.html#how-to-make-a-will-in-tennessee)
- [What happens if you die without a will in Tennessee](learn.html#what-happens-if-you-die-without-a-will-in-tennessee)
- [How to avoid probate in Tennessee](learn.html#how-to-avoid-probate-in-tennessee)

## Sources

- [Tennessee Code 35-15-602](https://law.justia.com/codes/tennessee/title-35/chapter-15/part-6/section-35-15-602/): revoking or amending a revocable trust
- [Tennessee Code 35-15-1013](https://law.justia.com/codes/tennessee/title-35/chapter-15/part-10/section-35-15-1013/): certification of trust
- [Tennessee Department of Revenue: inheritance tax repealed](https://revenue.support.tn.gov/hc/en-us/articles/360057124512-IT-1-Inheritance-Tax-Repealed)

=== how-to-make-a-living-trust-in-massachusetts
title: How to make a living trust in Massachusetts
category: Trust guides
date: 2026-12-14
summary: Massachusetts living trust rules in plain English: changing your trust, moving your home in, certifications of trust and the $2 million estate tax.
image: learn-trust-massachusetts
alt: Tovakin guide to making a living trust in Massachusetts
cta: Start your Massachusetts living trust | trust.html
---
A Massachusetts living trust is revocable unless it expressly says otherwise. Massachusetts also has one of the lowest estate tax thresholds in the country, at $2 million, so it is worth knowing what a trust does and doesn't do about that.

## Massachusetts living trust rules at a glance

| Question | Massachusetts rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [M.G.L. c. 203E, s. 602](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter203E/Section602) |
| How to change it | The way the trust says, or any method that clearly shows your intent | [M.G.L. c. 203E, s. 602](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter203E/Section602) |
| Moving your home in | A new deed recorded at the registry of deeds | |
| Proving the trust to a bank | A certification of trust | [M.G.L. c. 203E, s. 1013](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter203E/Section1013) |
| State estate tax | Yes, for estates over $2,000,000 for deaths in 2023 and later | [Mass. Department of Revenue](https://www.mass.gov/info-details/massachusetts-estate-tax-guide) |

## Signing your Massachusetts trust

Most people sign their trust in front of a notary so banks, title companies and the registry accept it easily. A Massachusetts trust is revocable unless its terms expressly say it is irrevocable ([M.G.L. c. 203E, s. 602](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter203E/Section602)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no method, you can use any method that shows clear and convincing evidence of your intent. In a joint trust, each spouse can revoke or amend the part they contributed, and the trustee must tell the other ([M.G.L. c. 203E, s. 602](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter203E/Section602)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it at the registry of deeds for the county where the home is. If you have recorded a homestead declaration, ask the registry or an attorney whether you need to record a new one after the transfer, so your homestead protection continues.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. Someone who relies on it in good faith is protected, and someone who demands the whole trust without good faith can be liable for damages ([M.G.L. c. 203E, s. 1013](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter203E/Section1013)).

## Estate tax

Massachusetts has its own estate tax. For deaths in 2023 and later, an estate must file if the gross estate plus certain lifetime gifts is more than $2,000,000 ([Massachusetts Department of Revenue](https://www.mass.gov/info-details/massachusetts-estate-tax-guide)). A basic revocable living trust doesn't reduce estate tax on its own, because you still control the property.

## Do you need a living trust in Massachusetts?

A will goes through Probate and Family Court after you die. A funded living trust generally skips that, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Massachusetts](learn.html#how-to-make-a-will-in-massachusetts).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust, and check your homestead declaration.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Massachusetts living trust later?** Yes, unless it expressly says it is irrevocable.

**Does a living trust avoid Massachusetts estate tax?** No. A basic revocable trust doesn't reduce estate tax on its own.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

## More Massachusetts guides

- [How to make a will in Massachusetts](learn.html#how-to-make-a-will-in-massachusetts)
- [What happens if you die without a will in Massachusetts](learn.html#what-happens-if-you-die-without-a-will-in-massachusetts)
- [How to avoid probate in Massachusetts](learn.html#how-to-avoid-probate-in-massachusetts)

## Sources

- [M.G.L. c. 203E, s. 602](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter203E/Section602): revoking or amending a revocable trust
- [M.G.L. c. 203E, s. 1013](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter203E/Section1013): certification of trust
- [Massachusetts Department of Revenue: estate tax guide](https://www.mass.gov/info-details/massachusetts-estate-tax-guide)

=== how-to-make-a-living-trust-in-indiana
title: How to make a living trust in Indiana
category: Trust guides
date: 2026-12-14
summary: Indiana living trust rules in plain English: changing your trust, moving your home in, certifications of trust and whether you need one.
image: learn-trust-indiana
alt: Tovakin guide to making a living trust in Indiana
cta: Start your Indiana living trust | trust.html
---
An Indiana living trust made after June 30, 2005 is revocable unless it expressly says otherwise. Like any living trust, it only controls property you actually move into it.

## Indiana living trust rules at a glance

| Question | Indiana rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [Ind. Code 30-4-3-1.5](https://law.justia.com/codes/indiana/title-30/article-4/chapter-3/section-30-4-3-1-5/) |
| How to change it | The way the trust says, a later will that refers to it, or another writing that clearly shows your intent | [Ind. Code 30-4-3-1.5](https://law.justia.com/codes/indiana/title-30/article-4/chapter-3/section-30-4-3-1-5/) |
| Moving your home in | A new deed recorded with the county recorder | |
| Proving the trust to a bank | A certification of trust | [Ind. Code 30-4-4-5](https://law.justia.com/codes/indiana/title-30/article-4/chapter-4/section-30-4-4-5/) |
| State death tax | None | |

## Signing your Indiana trust

Sign your trust in writing. Most people sign in front of a notary so banks and title companies accept it easily. An Indiana trust made after June 30, 2005 can be revoked or amended unless its terms expressly say it is irrevocable ([Ind. Code 30-4-3-1.5](https://law.justia.com/codes/indiana/title-30/article-4/chapter-3/section-30-4-3-1-5/)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no exclusive method, you can also use a later will or codicil that expressly refers to the trust, or another writing that shows clear and convincing evidence of your intent ([Ind. Code 30-4-3-1.5](https://law.justia.com/codes/indiana/title-30/article-4/chapter-3/section-30-4-3-1-5/)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the recorder in the county where the home is. Check with your county auditor that your homestead deduction carries over after the transfer.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists, who the trustee is and what they can do. People who rely on it in good faith are protected, and someone who demands the whole trust without good faith can be liable for damages ([Ind. Code 30-4-4-5](https://law.justia.com/codes/indiana/title-30/article-4/chapter-4/section-30-4-4-5/)).

## Do you need a living trust in Indiana?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Indiana](learn.html#how-to-make-a-will-in-indiana).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust, and check your homestead deduction.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Indiana living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does Indiana have an estate or inheritance tax?** No.

## More Indiana guides

- [How to make a will in Indiana](learn.html#how-to-make-a-will-in-indiana)
- [What happens if you die without a will in Indiana](learn.html#what-happens-if-you-die-without-a-will-in-indiana)
- [How to avoid probate in Indiana](learn.html#how-to-avoid-probate-in-indiana)

## Sources

- [Indiana Code 30-4-3-1.5](https://law.justia.com/codes/indiana/title-30/article-4/chapter-3/section-30-4-3-1-5/): revoking or amending a trust
- [Indiana Code 30-4-4-5](https://law.justia.com/codes/indiana/title-30/article-4/chapter-4/section-30-4-4-5/): certification of trust

=== how-to-make-a-living-trust-in-maryland
title: How to make a living trust in Maryland
category: Trust guides
date: 2026-12-14
summary: Maryland living trust rules in plain English: changing your trust, moving your home in, certifications of trust, and Maryland's estate and inheritance taxes.
image: learn-trust-maryland
alt: Tovakin guide to making a living trust in Maryland
cta: Start your Maryland living trust | trust.html
---
A Maryland living trust made on or after January 1, 2015 is revocable unless it expressly says otherwise. Maryland is the only state with both an estate tax and an inheritance tax, so it helps to know what a trust does and doesn't change.

## Maryland living trust rules at a glance

| Question | Maryland rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [Est. & Trusts 14.5-602](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=14.5-602&enactments=false) |
| How to change it | The way the trust says, a later will that refers to it, or any method that clearly shows your intent | [Est. & Trusts 14.5-602](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=14.5-602&enactments=false) |
| Moving your home in | A new deed recorded in the county land records | |
| Proving the trust to a bank | A certification of trust | [Est. & Trusts 14.5-910](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=14.5-910&enactments=false) |
| Inheritance tax | 10% on property left outside the close family | [Maryland Register of Wills](https://registers.maryland.gov/main/taxes.html) |

## Signing your Maryland trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A Maryland trust made on or after January 1, 2015 can be revoked or amended unless its terms expressly say it is irrevocable ([Est. & Trusts 14.5-602](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=14.5-602&enactments=false)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no exclusive method, you can also use a later will or codicil that expressly refers to the trust, or any other method that shows clear and convincing evidence of your intent ([Est. & Trusts 14.5-602](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=14.5-602&enactments=false)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it in the land records of the county where the home is. Ask the clerk's office about recording requirements and any transfer or recordation tax forms before you file.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. People who rely on it reasonably are protected ([Est. & Trusts 14.5-910](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=14.5-910&enactments=false)).

## Estate and inheritance taxes

Maryland charges a 10% inheritance tax on property left to people outside the close family, such as nieces, nephews, cousins and friends. Spouses, children, grandchildren, parents, siblings and stepchildren are exempt ([Maryland Register of Wills](https://registers.maryland.gov/main/taxes.html)). Maryland also has a separate estate tax for larger estates. A revocable living trust doesn't avoid either tax on its own.

## Do you need a living trust in Maryland?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Maryland](learn.html#how-to-make-a-will-in-maryland).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Maryland living trust later?** Yes, unless it expressly says it is irrevocable.

**Does a living trust avoid Maryland inheritance tax?** No. The tax depends on who receives the property, not whether it passes by will or trust.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

## More Maryland guides

- [How to make a will in Maryland](learn.html#how-to-make-a-will-in-maryland)
- [What happens if you die without a will in Maryland](learn.html#what-happens-if-you-die-without-a-will-in-maryland)
- [How to avoid probate in Maryland](learn.html#how-to-avoid-probate-in-maryland)

## Sources

- [Maryland Estates and Trusts 14.5-602](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=14.5-602&enactments=false): revoking or amending a trust
- [Maryland Estates and Trusts 14.5-910](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=14.5-910&enactments=false): certification of trust
- [Maryland Register of Wills: inheritance tax](https://registers.maryland.gov/main/taxes.html)

=== how-to-make-a-living-trust-in-wisconsin
title: How to make a living trust in Wisconsin
category: Trust guides
date: 2026-12-14
summary: Wisconsin living trust rules in plain English: changing your trust, marital property, moving your home in and whether you need one.
image: learn-trust-wisconsin
alt: Tovakin guide to making a living trust in Wisconsin
cta: Start your Wisconsin living trust | trust.html
---
A Wisconsin living trust made on or after July 1, 2014 is presumed revocable unless it expressly says otherwise. Wisconsin is also a marital property state, which matters for married couples making a joint trust.

## Wisconsin living trust rules at a glance

| Question | Wisconsin rule | Law |
|---|---|---|
| Can you change or cancel it | Presumed yes, unless it expressly says it is irrevocable | [Wis. Stat. 701.0602](https://docs.legis.wisconsin.gov/document/statutes/701.0602) |
| How to change it | The way the trust says, a later will that refers to it, or any method that clearly shows your intent | [Wis. Stat. 701.0602](https://docs.legis.wisconsin.gov/document/statutes/701.0602) |
| Joint trusts | Either spouse can revoke as to marital property, but changes need both | [Wis. Stat. 701.0602](https://docs.legis.wisconsin.gov/document/statutes/701.0602) |
| Moving your home in | A new deed recorded with the county register of deeds | |
| State estate tax | None | |

## Signing your Wisconsin trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A Wisconsin trust made on or after July 1, 2014 is presumed revocable unless its terms expressly say it is irrevocable ([Wis. Stat. 701.0602](https://docs.legis.wisconsin.gov/document/statutes/701.0602)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no method, you can also use a later will or codicil that expressly refers to the trust, or any other method that shows clear and convincing evidence of your intent ([Wis. Stat. 701.0602](https://docs.legis.wisconsin.gov/document/statutes/701.0602)).

**Marital property.** Wisconsin is a marital property state, its version of [community property](learn.html#community-property-states). In a joint trust, either spouse can revoke as to marital property, but changes need both, and the trustee must tell the other spouse about a change made by one.

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the register of deeds in the county where the home is. Ask the register's office about the electronic real estate transfer return and any fee exemption before you file.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Do you need a living trust in Wisconsin?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Wisconsin](learn.html#how-to-make-a-will-in-wisconsin).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Wisconsin living trust later?** Yes, unless it expressly says it is irrevocable.

**Can one spouse cancel a joint trust?** Either spouse can revoke as to marital property, but changes need both.

**Does Wisconsin have an estate tax?** No.

## More Wisconsin guides

- [How to make a will in Wisconsin](learn.html#how-to-make-a-will-in-wisconsin)
- [What happens if you die without a will in Wisconsin](learn.html#what-happens-if-you-die-without-a-will-in-wisconsin)
- [How to avoid probate in Wisconsin](learn.html#how-to-avoid-probate-in-wisconsin)

## Sources

- [Wisconsin Statutes 701.0602](https://docs.legis.wisconsin.gov/document/statutes/701.0602): revoking or amending a revocable trust

=== how-to-make-a-living-trust-in-south-carolina
title: How to make a living trust in South Carolina
category: Trust guides
date: 2026-12-14
summary: South Carolina living trust rules in plain English: changing your trust, moving your home in, and recording a certification of trust.
image: learn-trust-south-carolina
alt: Tovakin guide to making a living trust in South Carolina
cta: Start your South Carolina living trust | trust.html
---
A South Carolina living trust is revocable unless it expressly says otherwise. When your trust holds real estate, South Carolina lets you record a short certification of trust instead of the whole document.

## South Carolina living trust rules at a glance

| Question | South Carolina rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [S.C. Code 62-7-602](https://www.scstatehouse.gov/code/t62c007.php) |
| How to change it | The way the trust says, a later will that refers to it, or a writing delivered to the trustee | [S.C. Code 62-7-602](https://www.scstatehouse.gov/code/t62c007.php) |
| Moving your home in | A new deed recorded with the register of deeds or clerk of court | |
| Proving the trust | A certification of trust, which can be recorded for real estate | [S.C. Code 62-7-1013](https://www.scstatehouse.gov/code/t62c007.php) |
| State estate tax | None | |

## Signing your South Carolina trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A South Carolina trust is revocable unless its terms expressly say it is irrevocable ([S.C. Code 62-7-602](https://www.scstatehouse.gov/code/t62c007.php)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no exclusive method, you can use a later will or codicil that expressly refers to the trust, or another written document delivered to the trustee, as long as it clearly shows your intent ([S.C. Code 62-7-602](https://www.scstatehouse.gov/code/t62c007.php)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the register of deeds, or the clerk of court in some counties, where the home is. Check with your county assessor that your legal residence assessment carries over after the transfer.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. For real estate, it can be signed and acknowledged so it can be recorded with the register of deeds. Someone who demands the whole trust without good faith can be liable for damages ([S.C. Code 62-7-1013](https://www.scstatehouse.gov/code/t62c007.php)).

## Do you need a living trust in South Carolina?

A will goes through probate court after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in South Carolina](learn.html#how-to-make-a-will-in-south-carolina).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust, and check your legal residence assessment.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my South Carolina living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to record my whole trust to hold real estate?** No. A certification of trust can be recorded instead.

**Does South Carolina have an estate tax?** No.

## More South Carolina guides

- [How to make a will in South Carolina](learn.html#how-to-make-a-will-in-south-carolina)
- [What happens if you die without a will in South Carolina](learn.html#what-happens-if-you-die-without-a-will-in-south-carolina)
- [How to avoid probate in South Carolina](learn.html#how-to-avoid-probate-in-south-carolina)

## Sources

- [S.C. Code Title 62, Chapter 7](https://www.scstatehouse.gov/code/t62c007.php): sections 62-7-602 (revoking or amending a trust) and 62-7-1013 (certification of trust)

=== how-to-make-a-living-trust-in-oregon
title: How to make a living trust in Oregon
category: Trust guides
date: 2026-12-14
summary: Oregon living trust rules in plain English: changing your trust (not by will), certifications of trust, and Oregon's $1 million estate tax.
image: learn-trust-oregon
alt: Tovakin guide to making a living trust in Oregon
cta: Start your Oregon living trust | trust.html
---
An Oregon living trust is revocable unless it expressly says otherwise. Two Oregon twists: you can't change your trust through your will, and Oregon's estate tax starts at $1 million, one of the lowest thresholds in the country.

## Oregon living trust rules at a glance

| Question | Oregon rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [ORS 130.505](https://www.oregonlegislature.gov/bills_laws/ors/ors130.html) |
| How to change it | The way the trust says, or any method other than a will that clearly shows your intent | [ORS 130.505](https://www.oregonlegislature.gov/bills_laws/ors/ors130.html) |
| Moving your home in | A new deed recorded with the county clerk | |
| Proving the trust to a bank | A certification of trust signed by all trustees | [ORS 130.860](https://www.oregonlegislature.gov/bills_laws/ors/ors130.html) |
| State estate tax | Yes, for estates of $1,000,000 or more | [Oregon Department of Revenue](https://www.oregon.gov/dor/programs/individuals/pages/estate.aspx) |

## Signing your Oregon trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. An Oregon trust made on or after January 1, 2006 is revocable unless its terms expressly say it is irrevocable ([ORS 130.505](https://www.oregonlegislature.gov/bills_laws/ors/ors130.html)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no method, you can use any method that shows clear and convincing evidence of your intent, except a will or codicil ([ORS 130.505](https://www.oregonlegislature.gov/bills_laws/ors/ors130.html)). Make changes with a signed amendment, not your will.

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the clerk of the county where the home is.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Someone dealing with your trustee can ask for a certification of trust, signed by all trustees, instead of the whole trust. They can't demand the full document, only excerpts that show the trustee's authority. People who rely on it in good faith are protected ([ORS 130.860](https://www.oregonlegislature.gov/bills_laws/ors/ors130.html)).

## Estate tax

Oregon has its own estate tax. An estate worth $1 million or more must file an Oregon return ([Oregon Department of Revenue](https://www.oregon.gov/dor/programs/individuals/pages/estate.aspx)). A revocable living trust on its own doesn't reduce estate tax, because you still control the property.

## Do you need a living trust in Oregon?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Oregon](learn.html#how-to-make-a-will-in-oregon).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Oregon trust in my will?** No. Use a signed amendment or the method your trust describes.

**Does a living trust avoid Oregon estate tax?** No. A revocable trust doesn't reduce estate tax on its own.

**Can a bank demand my whole trust?** No. It can ask for a certification of trust and excerpts showing the trustee's authority.

## More Oregon guides

- [How to make a will in Oregon](learn.html#how-to-make-a-will-in-oregon)
- [What happens if you die without a will in Oregon](learn.html#what-happens-if-you-die-without-a-will-in-oregon)
- [How to avoid probate in Oregon](learn.html#how-to-avoid-probate-in-oregon)

## Sources

- [ORS chapter 130](https://www.oregonlegislature.gov/bills_laws/ors/ors130.html): sections 130.505 (revoking or amending a trust) and 130.860 (certification of trust)
- [Oregon Department of Revenue: estate tax](https://www.oregon.gov/dor/programs/individuals/pages/estate.aspx)

=== how-to-make-a-living-trust-in-oklahoma
title: How to make a living trust in Oklahoma
category: Trust guides
date: 2026-12-14
summary: Oklahoma living trust rules in plain English: changing your trust, moving your home in, and filing a memorandum of trust with the county clerk.
image: learn-trust-oklahoma
alt: Tovakin guide to making a living trust in Oklahoma
cta: Start your Oklahoma living trust | trust.html
---
An Oklahoma living trust is revocable unless it expressly says otherwise. When your trust takes title to Oklahoma real estate, the trustee files a short memorandum of trust with the county clerk.

## Oklahoma living trust rules at a glance

| Question | Oklahoma rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it is expressly made irrevocable | [60 O.S. 175.41](https://oklegislature.gov/OK_Statutes/CompleteTitles/os60.pdf) |
| Moving your home in | A new deed recorded with the county clerk | |
| Memorandum of trust | Filed with the county clerk when real estate goes into the trust, giving the trust's date and trustees | [60 O.S. 175.6a](https://oklegislature.gov/OK_Statutes/CompleteTitles/os60.pdf) |
| State estate tax | None | |

## Signing your Oklahoma trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. Every Oklahoma trust is revocable by the person who made it unless the trust document expressly makes it irrevocable ([60 O.S. 175.41](https://oklegislature.gov/OK_Statutes/CompleteTitles/os60.pdf)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the clerk of the county where the home is. Check with your county assessor that your homestead exemption carries over after the transfer.

**Memorandum of trust.** When real estate is transferred to the trust, the trustee files a memorandum of trust with the county clerk where the property is. It states the date the trust was created and the trustee's name. People who buy from the trustee in good faith can then rely on the trustee's authority ([60 O.S. 175.6a](https://oklegislature.gov/OK_Statutes/CompleteTitles/os60.pdf)).

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Do you need a living trust in Oklahoma?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Oklahoma](learn.html#how-to-make-a-will-in-oklahoma).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- File a memorandum of trust with the county clerk.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Oklahoma living trust later?** Yes, unless it is expressly made irrevocable.

**Do I have to record my whole trust?** No. Oklahoma uses a short memorandum of trust for real estate.

**Does Oklahoma have an estate tax?** No.

## More Oklahoma guides

- [How to make a will in Oklahoma](learn.html#how-to-make-a-will-in-oklahoma)
- [What happens if you die without a will in Oklahoma](learn.html#what-happens-if-you-die-without-a-will-in-oklahoma)
- [How to avoid probate in Oklahoma](learn.html#how-to-avoid-probate-in-oklahoma)

## Sources

- [Oklahoma Statutes Title 60](https://oklegislature.gov/OK_Statutes/CompleteTitles/os60.pdf): sections 175.41 (revoking a trust) and 175.6a (memorandum of trust)

=== how-to-make-a-living-trust-in-utah
title: How to make a living trust in Utah
category: Trust guides
date: 2026-12-14
summary: Utah living trust rules in plain English: changing your trust, moving your home in, certifications of trust and whether you need one.
image: learn-trust-utah
alt: Tovakin guide to making a living trust in Utah
cta: Start your Utah living trust | trust.html
---
A Utah living trust is revocable unless it expressly says otherwise, so you can change it as your life changes. Like any living trust, it only controls property you actually move into it.

## Utah living trust rules at a glance

| Question | Utah rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [Utah Code 75-7-605](https://le.utah.gov/xcode/Title75/Chapter7/75-7-S605.html) |
| How to change it | The way the trust says, a later will that refers to it, or any method that clearly shows your intent | [Utah Code 75-7-605](https://le.utah.gov/xcode/Title75/Chapter7/75-7-S605.html) |
| Moving your home in | A new deed recorded with the county recorder | |
| Proving the trust to a bank | A certification of trust | [Utah Code 75-7-1013](https://le.utah.gov/xcode/Title75/Chapter7/75-7-S1013.html) |
| State estate tax | None | |

## Signing your Utah trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A Utah trust made on or after May 1, 2004 is revocable unless its terms expressly say it is irrevocable ([Utah Code 75-7-605](https://le.utah.gov/xcode/Title75/Chapter7/75-7-S605.html)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no exclusive method, you can also use a later will or codicil that expressly refers to the trust, or any other method that shows clear and convincing evidence of your intent ([Utah Code 75-7-605](https://le.utah.gov/xcode/Title75/Chapter7/75-7-S605.html)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the recorder of the county where the home is. Check with your county assessor that your primary residential exemption carries over after the transfer.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. People who rely on it in good faith are protected, and someone who demands the whole trust without good faith can be liable for costs and damages ([Utah Code 75-7-1013](https://le.utah.gov/xcode/Title75/Chapter7/75-7-S1013.html)).

## Do you need a living trust in Utah?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Utah](learn.html#how-to-make-a-will-in-utah).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Utah living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does Utah have an estate tax?** No.

## More Utah guides

- [How to make a will in Utah](learn.html#how-to-make-a-will-in-utah)
- [What happens if you die without a will in Utah](learn.html#what-happens-if-you-die-without-a-will-in-utah)
- [How to avoid probate in Utah](learn.html#how-to-avoid-probate-in-utah)

## Sources

- [Utah Code 75-7-605](https://le.utah.gov/xcode/Title75/Chapter7/75-7-S605.html): revoking or amending a revocable trust
- [Utah Code 75-7-1013](https://le.utah.gov/xcode/Title75/Chapter7/75-7-S1013.html): certification of trust

=== how-to-make-a-living-trust-in-nevada
title: How to make a living trust in Nevada
category: Trust guides
date: 2026-12-14
summary: Nevada living trust rules in plain English: why it must say "revocable," community property, moving your home in and certifications of trust.
image: learn-trust-nevada
alt: Tovakin guide to making a living trust in Nevada
cta: Start your Nevada living trust | trust.html
---
A Nevada living trust must expressly say you can revoke it. Otherwise Nevada treats it as irrevocable. Nevada is also a community property state, which matters for married couples making a joint trust.

## Nevada living trust rules at a glance

| Question | Nevada rule | Law |
|---|---|---|
| Can you change or cancel it | Only if the trust expressly reserves your right to revoke | [NRS 163.004](https://www.leg.state.nv.us/NRS/NRS-163.html#NRS163Sec004) |
| Moving your home in | A new deed recorded with the county recorder | |
| Proving the trust to a bank | A certification of trust, an affidavit signed and acknowledged by all acting trustees | [NRS 164.400](https://www.leg.state.nv.us/NRS/NRS-164.html#NRS164Sec400) |
| State estate tax | None | |

## Signing your Nevada trust

Most people sign their trust in front of a notary so banks and title companies accept it easily.

**Make sure it says "revocable."** In Nevada, a trust is irrevocable unless the person creating it expressly reserves the right to revoke it in the trust document. A power to amend, or a power given to someone else, does not make it revocable ([NRS 163.004](https://www.leg.state.nv.us/NRS/NRS-163.html#NRS163Sec004)).

**Community property.** Nevada is a [community property state](learn.html#community-property-states). Married couples often use a joint trust so both halves of their community property are covered.

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the recorder of the county where the home is. Ask the recorder's office about the declaration of value and any transfer tax exemption before you file.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust. In Nevada it is an affidavit signed and acknowledged by all currently acting trustees ([NRS 164.400](https://www.leg.state.nv.us/NRS/NRS-164.html#NRS164Sec400)). It confirms the trust exists and who can act for it, without revealing who inherits, and people who rely on it without knowing it is wrong are protected ([NRS 164.430](https://www.leg.state.nv.us/NRS/NRS-164.html#NRS164Sec430)).

## Do you need a living trust in Nevada?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Nevada](learn.html#how-to-make-a-will-in-nevada).

## Checklist

- Make sure the trust expressly says you can revoke it.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Is a Nevada trust revocable automatically?** No. It must expressly reserve your right to revoke it.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does Nevada have an estate tax?** No.

## More Nevada guides

- [How to make a will in Nevada](learn.html#how-to-make-a-will-in-nevada)
- [What happens if you die without a will in Nevada](learn.html#what-happens-if-you-die-without-a-will-in-nevada)
- [How to avoid probate in Nevada](learn.html#how-to-avoid-probate-in-nevada)

## Sources

- [NRS 163.004](https://www.leg.state.nv.us/NRS/NRS-163.html#NRS163Sec004): trusts are irrevocable unless the right to revoke is reserved
- [NRS 164.400](https://www.leg.state.nv.us/NRS/NRS-164.html#NRS164Sec400) and [NRS 164.430](https://www.leg.state.nv.us/NRS/NRS-164.html#NRS164Sec430): certification of trust

=== how-to-make-a-living-trust-in-iowa
title: How to make a living trust in Iowa
category: Trust guides
date: 2026-12-14
summary: Iowa living trust rules in plain English: changing your trust, moving your home in, certifications of trust and whether you need one.
image: learn-trust-iowa
alt: Tovakin guide to making a living trust in Iowa
cta: Start your Iowa living trust | trust.html
---
An Iowa living trust is revocable unless it expressly says otherwise. Iowa has one twist worth knowing: if you change your trust by letter instead of the method the trust describes, the signed writing must be delivered to your trustee while you are alive.

## Iowa living trust rules at a glance

| Question | Iowa rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [Iowa Code 633A.3102](https://www.legis.iowa.gov/docs/code/633A.3102.pdf) |
| How to change it | The way the trust says, a signed writing delivered to the trustee, or a later will that refers to the trust | [Iowa Code 633A.3102](https://www.legis.iowa.gov/docs/code/633A.3102.pdf) |
| Moving your home in | A new deed recorded with the county recorder | |
| Proving the trust to a bank | A certification of trust, sworn before a notary or signed under penalty of perjury | [Iowa Code 633A.4604](https://www.legis.iowa.gov/docs/code/633A.4604.pdf) |
| State death tax | Inheritance tax repealed for deaths on or after January 1, 2025 | [Iowa Code 450.98](https://www.legis.iowa.gov/docs/code/450.98.pdf) |

## Signing your Iowa trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. An Iowa trust made on or after July 1, 2000 is revocable unless its terms expressly say it is irrevocable ([Iowa Code 633A.3102](https://www.legis.iowa.gov/docs/code/633A.3102.pdf)).

## Changing or revoking the trust

You change or revoke the trust the way it says. Unless the trust makes its method exclusive, you can also use a signed writing, other than a will, delivered to the trustee during your lifetime, or a later will or codicil that expressly refers to the trust. In a joint trust, each person can change the part they contributed ([Iowa Code 633A.3102](https://www.legis.iowa.gov/docs/code/633A.3102.pdf)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the recorder of the county where the home is. Check with your county assessor that your homestead credit carries over after the transfer.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee or the trustee's attorney can give a certification of trust. It names the acting trustees and confirms the trust hasn't been changed, and it is sworn before a notary or signed under penalty of perjury. A bank can take up to ten business days to verify it, and one that unreasonably demands the whole trust can be liable ([Iowa Code 633A.4604](https://www.legis.iowa.gov/docs/code/633A.4604.pdf)).

## Do you need a living trust in Iowa?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Iowa](learn.html#how-to-make-a-will-in-iowa).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Iowa living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does Iowa still have an inheritance tax?** Not for deaths on or after January 1, 2025.

## More Iowa guides

- [How to make a will in Iowa](learn.html#how-to-make-a-will-in-iowa)
- [What happens if you die without a will in Iowa](learn.html#what-happens-if-you-die-without-a-will-in-iowa)
- [How to avoid probate in Iowa](learn.html#how-to-avoid-probate-in-iowa)

## Sources

- [Iowa Code 633A.3102](https://www.legis.iowa.gov/docs/code/633A.3102.pdf): revoking or amending a trust
- [Iowa Code 633A.4604](https://www.legis.iowa.gov/docs/code/633A.4604.pdf): certification of trust
- [Iowa Code 450.98](https://www.legis.iowa.gov/docs/code/450.98.pdf): end of the inheritance tax

=== how-to-make-a-living-trust-in-arkansas
title: How to make a living trust in Arkansas
category: Trust guides
date: 2026-12-14
summary: Arkansas living trust rules in plain English: changing your trust, moving your home in, certifications of trust and whether you need one.
image: learn-trust-arkansas
alt: Tovakin guide to making a living trust in Arkansas
cta: Start your Arkansas living trust | trust.html
---
An Arkansas living trust made on or after September 1, 2005 is revocable unless it expressly says otherwise. Like any living trust, it only controls property you actually move into it.

## Arkansas living trust rules at a glance

| Question | Arkansas rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [Ark. Code 28-73-602](https://codes.findlaw.com/ar/title-28-wills-estates-and-fiduciary-relationships/ar-code-sect-28-73-602/) |
| How to change it | The way the trust says, a later will that refers to it, or any method that clearly shows your intent | [Ark. Code 28-73-602](https://codes.findlaw.com/ar/title-28-wills-estates-and-fiduciary-relationships/ar-code-sect-28-73-602/) |
| Moving your home in | A new deed recorded in the county where the home is | |
| Proving the trust to a bank | A certification of trust | [Ark. Code 28-73-1013](https://codes.findlaw.com/ar/title-28-wills-estates-and-fiduciary-relationships/ar-code-sect-28-73-1013/) |
| State estate tax | None | |

## Signing your Arkansas trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. An Arkansas trust made on or after September 1, 2005 is revocable unless its terms expressly say it is irrevocable ([Ark. Code 28-73-602](https://codes.findlaw.com/ar/title-28-wills-estates-and-fiduciary-relationships/ar-code-sect-28-73-602/)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no exclusive method, you can also use a later will or codicil that expressly refers to the trust, or any other method that shows clear and convincing evidence of your intent ([Ark. Code 28-73-602](https://codes.findlaw.com/ar/title-28-wills-estates-and-fiduciary-relationships/ar-code-sect-28-73-602/)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it in the county where the home is. Check with your county assessor that your homestead credit carries over after the transfer.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. Someone who demands the whole trust without good faith can be liable for damages ([Ark. Code 28-73-1013](https://codes.findlaw.com/ar/title-28-wills-estates-and-fiduciary-relationships/ar-code-sect-28-73-1013/)).

## Do you need a living trust in Arkansas?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Arkansas](learn.html#how-to-make-a-will-in-arkansas).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Arkansas living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does Arkansas have an estate tax?** No.

## More Arkansas guides

- [How to make a will in Arkansas](learn.html#how-to-make-a-will-in-arkansas)
- [What happens if you die without a will in Arkansas](learn.html#what-happens-if-you-die-without-a-will-in-arkansas)
- [How to avoid probate in Arkansas](learn.html#how-to-avoid-probate-in-arkansas)

## Sources

- [Arkansas Code 28-73-602](https://codes.findlaw.com/ar/title-28-wills-estates-and-fiduciary-relationships/ar-code-sect-28-73-602/): revoking or amending a trust
- [Arkansas Code 28-73-1013](https://codes.findlaw.com/ar/title-28-wills-estates-and-fiduciary-relationships/ar-code-sect-28-73-1013/): certification of trust

=== how-to-make-a-living-trust-in-kansas
title: How to make a living trust in Kansas
category: Trust guides
date: 2026-12-14
summary: Kansas living trust rules in plain English: changing your trust, moving your home in, certifications of trust and whether you need one.
image: learn-trust-kansas
alt: Tovakin guide to making a living trust in Kansas
cta: Start your Kansas living trust | trust.html
---
A Kansas living trust made on or after January 1, 2003 is revocable unless it expressly says otherwise. Like any living trust, it only controls property you actually move into it.

## Kansas living trust rules at a glance

| Question | Kansas rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [K.S.A. 58a-602](https://www.ksrevisor.gov/statutes/chapters/ch58a/058a_006_0002.html) |
| How to change it | The way the trust says, a later will that refers to it, or any method that clearly shows your intent | [K.S.A. 58a-602](https://www.ksrevisor.gov/statutes/chapters/ch58a/058a_006_0002.html) |
| Moving your home in | A new deed recorded with the county register of deeds | |
| Proving the trust to a bank | An acknowledged certification of trust | [K.S.A. 58a-1013](https://www.ksrevisor.gov/statutes/chapters/ch58a/058a_010_0013.html) |
| State estate tax | None | |

## Signing your Kansas trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A Kansas trust made on or after January 1, 2003 is revocable unless its terms expressly say it is irrevocable ([K.S.A. 58a-602](https://www.ksrevisor.gov/statutes/chapters/ch58a/058a_006_0002.html)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no exclusive method, you can also use a later will or codicil that expressly refers to the trust, or any other method that shows clear and convincing evidence of your intent ([K.S.A. 58a-602](https://www.ksrevisor.gov/statutes/chapters/ch58a/058a_006_0002.html)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the register of deeds in the county where the home is.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give an acknowledged certification of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. Someone who demands the whole trust without good faith can be liable for damages ([K.S.A. 58a-1013](https://www.ksrevisor.gov/statutes/chapters/ch58a/058a_010_0013.html)).

## Do you need a living trust in Kansas?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Kansas](learn.html#how-to-make-a-will-in-kansas).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Kansas living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does Kansas have an estate tax?** No.

## More Kansas guides

- [How to make a will in Kansas](learn.html#how-to-make-a-will-in-kansas)
- [What happens if you die without a will in Kansas](learn.html#what-happens-if-you-die-without-a-will-in-kansas)
- [How to avoid probate in Kansas](learn.html#how-to-avoid-probate-in-kansas)

## Sources

- [K.S.A. 58a-602](https://www.ksrevisor.gov/statutes/chapters/ch58a/058a_006_0002.html): revoking or amending a trust
- [K.S.A. 58a-1013](https://www.ksrevisor.gov/statutes/chapters/ch58a/058a_010_0013.html): certification of trust

=== how-to-make-a-living-trust-in-new-mexico
title: How to make a living trust in New Mexico
category: Trust guides
date: 2026-12-14
summary: New Mexico living trust rules in plain English: changing your trust, moving your home in, certifications of trust and whether you need one.
image: learn-trust-new-mexico
alt: Tovakin guide to making a living trust in New Mexico
cta: Start your New Mexico living trust | trust.html
---
A New Mexico living trust made on or after July 1, 2003 is revocable unless it expressly says otherwise. New Mexico is also a community property state, which matters for married couples making a joint trust.

## New Mexico living trust rules at a glance

| Question | New Mexico rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [NMSA 46A-6-602](https://law.justia.com/codes/new-mexico/chapter-46a/article-6/section-46a-6-602/) |
| How to change it | The way the trust says, a later will that refers to it, or any method that clearly shows your intent | [NMSA 46A-6-602](https://law.justia.com/codes/new-mexico/chapter-46a/article-6/section-46a-6-602/) |
| Moving your home in | A new deed recorded with the county clerk | |
| Proving the trust to a bank | A certification of trust, which can be acknowledged for recording | [NMSA 46A-10-1013](https://law.justia.com/codes/new-mexico/chapter-46a/article-10/section-46a-10-1013/) |
| State estate tax | None | |

## Signing your New Mexico trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A New Mexico trust made on or after July 1, 2003 is revocable unless its terms expressly say it is irrevocable ([NMSA 46A-6-602](https://law.justia.com/codes/new-mexico/chapter-46a/article-6/section-46a-6-602/)).

**Community property.** New Mexico is a [community property state](learn.html#community-property-states). Married couples often use a joint trust so both halves of their community property are covered.

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no exclusive method, you can also use a later will or codicil that expressly refers to the trust, or any other method that shows clear and convincing evidence of your intent. Informal steps aren't enough: a New Mexico court held that filing for divorce did not revoke a trust ([NMSA 46A-6-602](https://law.justia.com/codes/new-mexico/chapter-46a/article-6/section-46a-6-602/)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the clerk of the county where the home is.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. For real estate, it can be acknowledged so it can be recorded ([NMSA 46A-10-1013](https://law.justia.com/codes/new-mexico/chapter-46a/article-10/section-46a-10-1013/)).

## Do you need a living trust in New Mexico?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in New Mexico](learn.html#how-to-make-a-will-in-new-mexico).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my New Mexico living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does New Mexico have an estate tax?** No.

## More New Mexico guides

- [How to make a will in New Mexico](learn.html#how-to-make-a-will-in-new-mexico)
- [What happens if you die without a will in New Mexico](learn.html#what-happens-if-you-die-without-a-will-in-new-mexico)
- [How to avoid probate in New Mexico](learn.html#how-to-avoid-probate-in-new-mexico)

## Sources

- [NMSA 46A-6-602](https://law.justia.com/codes/new-mexico/chapter-46a/article-6/section-46a-6-602/): revoking or amending a trust
- [NMSA 46A-10-1013](https://law.justia.com/codes/new-mexico/chapter-46a/article-10/section-46a-10-1013/): certification of trust

=== how-to-make-a-living-trust-in-nebraska
title: How to make a living trust in Nebraska
category: Trust guides
date: 2026-12-14
summary: Nebraska living trust rules in plain English: changing your trust, moving your home in, and Nebraska's inheritance tax.
image: learn-trust-nebraska
alt: Tovakin guide to making a living trust in Nebraska
cta: Start your Nebraska living trust | trust.html
---
A Nebraska living trust made on or after January 1, 2005 is revocable unless it expressly says otherwise. Nebraska is also one of the few states with an inheritance tax, and a living trust doesn't avoid it.

## Nebraska living trust rules at a glance

| Question | Nebraska rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [Neb. Rev. Stat. 30-3854](https://nebraskalegislature.gov/laws/statutes.php?statute=30-3854) |
| How to change it | The way the trust says, a later will that refers to it, or a signed, dated writing | [Neb. Rev. Stat. 30-3854](https://nebraskalegislature.gov/laws/statutes.php?statute=30-3854) |
| Moving your home in | A new deed recorded with the county register of deeds | |
| Inheritance tax | Close relatives pay 1% above $100,000 each; spouses are exempt | [Neb. Rev. Stat. 77-2004](https://nebraskalegislature.gov/laws/statutes.php?statute=77-2004) |

## Signing your Nebraska trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A Nebraska trust made on or after January 1, 2005 is revocable unless its terms expressly say it is irrevocable ([Neb. Rev. Stat. 30-3854](https://nebraskalegislature.gov/laws/statutes.php?statute=30-3854)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no exclusive method, you can also use a later will or codicil that expressly refers to the trust, or a dated written document signed by you, or by someone else in your name at your direction and in your presence ([Neb. Rev. Stat. 30-3854](https://nebraskalegislature.gov/laws/statutes.php?statute=30-3854)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the register of deeds in the county where the home is. Check with your county assessor that any homestead exemption carries over after the transfer.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Inheritance tax

Nebraska counties collect an inheritance tax from the people who inherit. For deaths from 2023 on, close relatives such as children, parents, grandchildren and siblings pay 1% on what they receive above $100,000 each, and property left to a surviving spouse is exempt ([Neb. Rev. Stat. 77-2004](https://nebraskalegislature.gov/laws/statutes.php?statute=77-2004)). The tax applies to property passing through a living trust too.

## Do you need a living trust in Nebraska?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Nebraska](learn.html#how-to-make-a-will-in-nebraska).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Nebraska living trust later?** Yes, unless it expressly says it is irrevocable.

**Does a living trust avoid Nebraska inheritance tax?** No. The tax depends on who receives the property, not whether it passes by will or trust.

## More Nebraska guides

- [How to make a will in Nebraska](learn.html#how-to-make-a-will-in-nebraska)
- [What happens if you die without a will in Nebraska](learn.html#what-happens-if-you-die-without-a-will-in-nebraska)
- [How to avoid probate in Nebraska](learn.html#how-to-avoid-probate-in-nebraska)

## Sources

- [Neb. Rev. Stat. 30-3854](https://nebraskalegislature.gov/laws/statutes.php?statute=30-3854): revoking or amending a trust
- [Neb. Rev. Stat. 77-2004](https://nebraskalegislature.gov/laws/statutes.php?statute=77-2004): inheritance tax for close relatives

=== how-to-make-a-living-trust-in-west-virginia
title: How to make a living trust in West Virginia
category: Trust guides
date: 2026-12-14
summary: West Virginia living trust rules in plain English: changing your trust, moving your home in, certifications of trust and whether you need one.
image: learn-trust-west-virginia
alt: Tovakin guide to making a living trust in West Virginia
cta: Start your West Virginia living trust | trust.html
---
A West Virginia living trust is revocable unless it expressly says otherwise, so you can change it as your life changes. Like any living trust, it only controls property you actually move into it.

## West Virginia living trust rules at a glance

| Question | West Virginia rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [W. Va. Code 44D-6-602](https://code.wvlegislature.gov/44D-6-602/) |
| How to change it | The way the trust says, or any method that clearly shows your intent | [W. Va. Code 44D-6-602](https://code.wvlegislature.gov/44D-6-602/) |
| Moving your home in | A new deed recorded with the county clerk | |
| Proving the trust to a bank | A certification of trust | [W. Va. Code 44D-10-1013](https://code.wvlegislature.gov/44D-10-1013/) |
| State estate tax | None | |

## Signing your West Virginia trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. West Virginia law calls the person creating the trust the grantor. A trust is revocable unless its terms expressly say it is irrevocable ([W. Va. Code 44D-6-602](https://code.wvlegislature.gov/44D-6-602/)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no method, you can use any other method that shows clear and convincing evidence of your intent ([W. Va. Code 44D-6-602](https://code.wvlegislature.gov/44D-6-602/)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the clerk of the county commission where the home is. Check with your county assessor that your homestead exemption carries over after the transfer.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. Someone who demands the whole trust without good faith can be liable for damages ([W. Va. Code 44D-10-1013](https://code.wvlegislature.gov/44D-10-1013/)).

## Do you need a living trust in West Virginia?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in West Virginia](learn.html#how-to-make-a-will-in-west-virginia).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my West Virginia living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does West Virginia have an estate tax?** No.

## More West Virginia guides

- [How to make a will in West Virginia](learn.html#how-to-make-a-will-in-west-virginia)
- [What happens if you die without a will in West Virginia](learn.html#what-happens-if-you-die-without-a-will-in-west-virginia)
- [How to avoid probate in West Virginia](learn.html#how-to-avoid-probate-in-west-virginia)

## Sources

- [W. Va. Code 44D-6-602](https://code.wvlegislature.gov/44D-6-602/): revoking or amending a trust
- [W. Va. Code 44D-10-1013](https://code.wvlegislature.gov/44D-10-1013/): certification of trust

=== how-to-make-a-living-trust-in-maine
title: How to make a living trust in Maine
category: Trust guides
date: 2026-12-14
summary: Maine living trust rules in plain English: changing your trust, moving your home in, certifications of trust and Maine's estate tax.
image: learn-trust-maine
alt: Tovakin guide to making a living trust in Maine
cta: Start your Maine living trust | trust.html
---
A Maine living trust made on or after July 1, 2005 is revocable unless it expressly says otherwise. Maine also has its own estate tax, so it helps to know what a trust does and doesn't change.

## Maine living trust rules at a glance

| Question | Maine rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [18-B M.R.S. 602](https://legislature.maine.gov/statutes/18-B/title18-Bsec602.html) |
| How to change it | The way the trust says, a later will that refers to it, or any method that clearly shows your intent | [18-B M.R.S. 602](https://legislature.maine.gov/statutes/18-B/title18-Bsec602.html) |
| Moving your home in | A new deed recorded at the county registry of deeds | |
| Proving the trust to a bank | A certification of trust | [18-B M.R.S. 1013](https://legislature.maine.gov/statutes/18-B/title18-Bsec1013.html) |
| State estate tax | Yes, $7,000,000 exclusion for deaths in 2025, adjusted yearly | [Maine Revenue Services](https://www.maine.gov/revenue/taxes/income-estate-tax/estate-tax-706me) |

## Signing your Maine trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A Maine trust made on or after July 1, 2005 is revocable unless its terms expressly say it is irrevocable ([18-B M.R.S. 602](https://legislature.maine.gov/statutes/18-B/title18-Bsec602.html)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no exclusive method, you can also use a later will or codicil that expressly refers to the trust, or any other method that shows clear and convincing evidence of your intent ([18-B M.R.S. 602](https://legislature.maine.gov/statutes/18-B/title18-Bsec602.html)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it at the registry of deeds for the county where the home is. Check with your town assessor that your homestead exemption carries over after the transfer.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. Someone who demands the whole trust in bad faith can be liable for damages ([18-B M.R.S. 1013](https://legislature.maine.gov/statutes/18-B/title18-Bsec1013.html)).

## Estate tax

Maine has its own estate tax. For deaths in 2025, the exclusion amount is $7,000,000, and it is adjusted each year ([Maine Revenue Services](https://www.maine.gov/revenue/taxes/income-estate-tax/estate-tax-706me)). A revocable living trust doesn't reduce estate tax on its own, because you still control the property.

## Do you need a living trust in Maine?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Maine](learn.html#how-to-make-a-will-in-maine).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Maine living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does a living trust avoid Maine estate tax?** No. A revocable trust doesn't reduce estate tax on its own.

## More Maine guides

- [How to make a will in Maine](learn.html#how-to-make-a-will-in-maine)
- [What happens if you die without a will in Maine](learn.html#what-happens-if-you-die-without-a-will-in-maine)
- [How to avoid probate in Maine](learn.html#how-to-avoid-probate-in-maine)

## Sources

- [18-B M.R.S. 602](https://legislature.maine.gov/statutes/18-B/title18-Bsec602.html): revoking or amending a trust
- [18-B M.R.S. 1013](https://legislature.maine.gov/statutes/18-B/title18-Bsec1013.html): certification of trust
- [Maine Revenue Services: estate tax](https://www.maine.gov/revenue/taxes/income-estate-tax/estate-tax-706me)

=== how-to-make-a-living-trust-in-montana
title: How to make a living trust in Montana
category: Trust guides
date: 2026-12-14
summary: Montana living trust rules in plain English: changing your trust, moving your home in, certifications of trust and whether you need one.
image: learn-trust-montana
alt: Tovakin guide to making a living trust in Montana
cta: Start your Montana living trust | trust.html
---
A Montana living trust is revocable unless it expressly says otherwise. One Montana twist: if your trust doesn't say how to change it, you change it with a writing delivered to your trustee.

## Montana living trust rules at a glance

| Question | Montana rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [MCA 72-38-602](https://mca.legmt.gov/bills/mca/title_0720/chapter_0380/part_0060/section_0020/0720-0380-0060-0020.html) |
| How to change it | The way the trust says, or a writing delivered to the trustee that clearly shows your intent | [MCA 72-38-602](https://mca.legmt.gov/bills/mca/title_0720/chapter_0380/part_0060/section_0020/0720-0380-0060-0020.html) |
| Moving your home in | A new deed recorded with the county clerk and recorder | |
| Proving the trust to a bank | A certification of trust | [MCA 72-38-1013](https://mca.legmt.gov/bills/mca/title_0720/chapter_0380/part_0100/section_0130/0720-0380-0100-0130.html) |
| State estate tax | None | |

## Signing your Montana trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A Montana trust made on or after October 1, 1989 is revocable unless its terms expressly say it is irrevocable ([MCA 72-38-602](https://mca.legmt.gov/bills/mca/title_0720/chapter_0380/part_0060/section_0020/0720-0380-0060-0020.html)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no method, you deliver a writing to the trustee that shows clear and convincing evidence of your intent ([MCA 72-38-602](https://mca.legmt.gov/bills/mca/title_0720/chapter_0380/part_0060/section_0020/0720-0380-0060-0020.html)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the clerk and recorder of the county where the home is.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. Someone who demands the whole trust without good faith can be liable for damages ([MCA 72-38-1013](https://mca.legmt.gov/bills/mca/title_0720/chapter_0380/part_0100/section_0130/0720-0380-0100-0130.html)).

## Do you need a living trust in Montana?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Montana](learn.html#how-to-make-a-will-in-montana).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Montana living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does Montana have an estate tax?** No.

## More Montana guides

- [How to make a will in Montana](learn.html#how-to-make-a-will-in-montana)
- [What happens if you die without a will in Montana](learn.html#what-happens-if-you-die-without-a-will-in-montana)
- [How to avoid probate in Montana](learn.html#how-to-avoid-probate-in-montana)

## Sources

- [MCA 72-38-602](https://mca.legmt.gov/bills/mca/title_0720/chapter_0380/part_0060/section_0020/0720-0380-0060-0020.html): revoking or amending a trust
- [MCA 72-38-1013](https://mca.legmt.gov/bills/mca/title_0720/chapter_0380/part_0100/section_0130/0720-0380-0100-0130.html): certification of trust

=== how-to-make-a-living-trust-in-delaware
title: How to make a living trust in Delaware
category: Trust guides
date: 2026-12-14
summary: Delaware living trust rules in plain English: the witness requirement, changing your trust, moving your home in and whether you need one.
image: learn-trust-delaware
alt: Tovakin guide to making a living trust in Delaware
cta: Start your Delaware living trust | trust.html
---
Delaware has its own signing rule for living trusts: the trust must be signed in front of at least one disinterested witness or two credible witnesses. A notary can serve as the witness.

## Delaware living trust rules at a glance

| Question | Delaware rule | Law |
|---|---|---|
| Signing | A writing you sign, witnessed by one disinterested person or two credible people | [12 Del. C. 3545](https://delcode.delaware.gov/title12/c035/sc03/index.html) |
| Who can witness | A notary can serve as the witness | [12 Del. C. 3545](https://delcode.delaware.gov/title12/c035/sc03/index.html) |
| Changing or revoking | In writing, with the same signing and witness rules | [12 Del. C. 3545](https://delcode.delaware.gov/title12/c035/sc03/index.html) |
| Moving your home in | A new deed recorded with the county recorder of deeds | |
| State estate tax | None | |

## Signing your Delaware trust

In Delaware, a trust that leaves property to someone after you die must be a writing you sign, witnessed in your presence by at least one disinterested person or two credible people. A disinterested person is someone whose interest in the trust wouldn't be affected. A notary can be that witness ([12 Del. C. 3545](https://delcode.delaware.gov/title12/c035/sc03/index.html)).

**Make sure it says "revocable."** Your trust should state expressly that you can revoke it.

## Changing or revoking the trust

Changes and revocations follow the same rule: a writing you sign, witnessed by one disinterested person or two credible people ([12 Del. C. 3545](https://delcode.delaware.gov/title12/c035/sc03/index.html)). Have a notary witness every amendment.

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the recorder of deeds in the county where the home is. Ask the recorder's office about transfer tax forms before you file.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Do you need a living trust in Delaware?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Delaware](learn.html#how-to-make-a-will-in-delaware).

## Checklist

- Make sure the trust expressly says it is revocable.
- Sign your trust in front of a notary or other disinterested witness.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Does a Delaware living trust need a witness?** Yes. It needs one disinterested witness or two credible witnesses, and a notary can be the witness.

**How do I change it?** With a signed writing that has the same kind of witness.

**Does Delaware have an estate tax?** No.

## More Delaware guides

- [How to make a will in Delaware](learn.html#how-to-make-a-will-in-delaware)
- [What happens if you die without a will in Delaware](learn.html#what-happens-if-you-die-without-a-will-in-delaware)
- [How to avoid probate in Delaware](learn.html#how-to-avoid-probate-in-delaware)

## Sources

- [12 Del. C. chapter 35, subchapter III](https://delcode.delaware.gov/title12/c035/sc03/index.html): section 3545 (signing, witnesses, changes and revocation)

=== how-to-make-a-living-trust-in-vermont
title: How to make a living trust in Vermont
category: Trust guides
date: 2026-12-14
summary: Vermont living trust rules in plain English: changing your trust, moving your home in, certificates of trust and Vermont's estate tax.
image: learn-trust-vermont
alt: Tovakin guide to making a living trust in Vermont
cta: Start your Vermont living trust | trust.html
---
A Vermont living trust is revocable unless it expressly says otherwise. Vermont also has its own estate tax, and a certificate of trust here is signed under oath before a notary.

## Vermont living trust rules at a glance

| Question | Vermont rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [14A V.S.A. 602](https://legislature.vermont.gov/statutes/section/14A/006/00602) |
| How to change it | The way the trust says, a later will that refers to it, or any method that clearly shows your intent | [14A V.S.A. 602](https://legislature.vermont.gov/statutes/section/14A/006/00602) |
| Moving your home in | A new deed recorded with the town clerk | |
| Proving the trust to a bank | A certificate of trust, signed under oath before a notary | [14A V.S.A. 1013](https://legislature.vermont.gov/statutes/section/14A/010/01013) |
| State estate tax | Yes, for estates over $5,000,000 | [Vermont Department of Taxes](https://tax.vermont.gov/individuals/estate-tax) |

## Signing your Vermont trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A Vermont trust is revocable unless its terms expressly say it is irrevocable ([14A V.S.A. 602](https://legislature.vermont.gov/statutes/section/14A/006/00602)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no exclusive method, you can also use a later will or codicil that expressly refers to the trust, or any other method that shows clear and convincing evidence of your intent ([14A V.S.A. 602](https://legislature.vermont.gov/statutes/section/14A/006/00602)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the clerk of the town where the home is. Ask the town clerk about the property transfer tax return and any exemption before you file.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certificate of trust, signed under oath before a notary. It summarizes the trust and the trustee's authority to sell, lease or mortgage trust property, and people can rely on it unless they know otherwise ([14A V.S.A. 1013](https://legislature.vermont.gov/statutes/section/14A/010/01013)).

## Estate tax

Vermont has its own estate tax for estates worth more than $5,000,000 ([Vermont Department of Taxes](https://tax.vermont.gov/individuals/estate-tax)). A revocable living trust doesn't reduce estate tax on its own, because you still control the property.

## Do you need a living trust in Vermont?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Vermont](learn.html#how-to-make-a-will-in-vermont).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Vermont living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certificate of trust is usually enough.

**Does a living trust avoid Vermont estate tax?** No. A revocable trust doesn't reduce estate tax on its own.

## More Vermont guides

- [How to make a will in Vermont](learn.html#how-to-make-a-will-in-vermont)
- [What happens if you die without a will in Vermont](learn.html#what-happens-if-you-die-without-a-will-in-vermont)
- [How to avoid probate in Vermont](learn.html#how-to-avoid-probate-in-vermont)

## Sources

- [14A V.S.A. 602](https://legislature.vermont.gov/statutes/section/14A/006/00602): revoking or amending a trust
- [14A V.S.A. 1013](https://legislature.vermont.gov/statutes/section/14A/010/01013): certificate of trust
- [Vermont Department of Taxes: estate tax](https://tax.vermont.gov/individuals/estate-tax)

=== how-to-make-a-living-trust-in-idaho
title: How to make a living trust in Idaho
category: Trust guides
date: 2026-12-14
summary: Idaho living trust rules in plain English: making it revocable, community property, moving your home in and certifications of trust.
image: learn-trust-idaho
alt: Tovakin guide to making a living trust in Idaho
cta: Start your Idaho living trust | trust.html
---
An Idaho living trust lets you keep control of your property during your life and pass it on without probate. Idaho is a community property state, which matters for married couples making a joint trust.

## Idaho living trust rules at a glance

| Question | Idaho rule | Law |
|---|---|---|
| Changing or cancelling it | Make sure the trust expressly says it is revocable | |
| Moving your home in | A new deed recorded with the county recorder | |
| Proving the trust to a bank | A certification of trust signed by all currently acting trustees | [Idaho Code 68-115](https://legislature.idaho.gov/statutesrules/idstat/Title68/T68CH1/SECT68-115) |
| Community property | Idaho is a community property state | |
| State estate tax | None | |

## Signing your Idaho trust

Most people sign their trust in front of a notary so banks and title companies accept it easily.

**Make sure it says "revocable."** Your trust should state expressly that you can revoke or amend it, and how.

**Community property.** Idaho is a [community property state](learn.html#community-property-states). Married couples often use a joint trust so both halves of their community property are covered.

## Changing or revoking the trust

Follow the method your trust describes for amendments and revocation, and put every change in a signed, dated writing.

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the recorder of the county where the home is. Check with your county assessor that your homeowner's exemption carries over after the transfer.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, the trustees can give a certification of trust. It confirms the trust exists, who the trustees are, their powers and whether the trust can be revoked. It must say the trust hasn't been changed in a way that makes it wrong, and it is signed by all currently acting trustees ([Idaho Code 68-115](https://legislature.idaho.gov/statutesrules/idstat/Title68/T68CH1/SECT68-115)).

## Do you need a living trust in Idaho?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Idaho](learn.html#how-to-make-a-will-in-idaho).

## Checklist

- Make sure the trust expressly says it is revocable.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Does an Idaho living trust need to say it is revocable?** Yes. State it expressly so you can change or cancel it.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does Idaho have an estate tax?** No.

## More Idaho guides

- [How to make a will in Idaho](learn.html#how-to-make-a-will-in-idaho)
- [What happens if you die without a will in Idaho](learn.html#what-happens-if-you-die-without-a-will-in-idaho)
- [How to avoid probate in Idaho](learn.html#how-to-avoid-probate-in-idaho)

## Sources

- [Idaho Code 68-115](https://legislature.idaho.gov/statutesrules/idstat/Title68/T68CH1/SECT68-115): certification of trust

=== how-to-make-a-living-trust-in-north-dakota
title: How to make a living trust in North Dakota
category: Trust guides
date: 2026-12-14
summary: North Dakota living trust rules in plain English: changing your trust, moving your home in, certifications of trust and whether you need one.
image: learn-trust-north-dakota
alt: Tovakin guide to making a living trust in North Dakota
cta: Start your North Dakota living trust | trust.html
---
A North Dakota living trust made on or after August 1, 2007 is revocable unless it expressly says otherwise. Like any living trust, it only controls property you actually move into it.

## North Dakota living trust rules at a glance

| Question | North Dakota rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [N.D.C.C. 59-14-02](https://ndlegis.gov/cencode/t59c14.pdf) |
| How to change it | The way the trust says, a later will that refers to it, or any method that clearly shows your intent | [N.D.C.C. 59-14-02](https://ndlegis.gov/cencode/t59c14.pdf) |
| Moving your home in | A new deed recorded with the county recorder | |
| Proving the trust to a bank | A certification of trust | [N.D.C.C. 59-18-13](https://ndlegis.gov/cencode/t59c18.pdf) |
| State estate tax | None | |

## Signing your North Dakota trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A North Dakota trust made on or after August 1, 2007 is revocable unless its terms expressly say it is irrevocable ([N.D.C.C. 59-14-02](https://ndlegis.gov/cencode/t59c14.pdf)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no exclusive method, you can also use a later will or codicil that expressly refers to the trust, or any other method that shows clear and convincing evidence of your intent ([N.D.C.C. 59-14-02](https://ndlegis.gov/cencode/t59c14.pdf)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the recorder of the county where the home is.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. Someone who demands the whole trust without good faith can be liable for damages ([N.D.C.C. 59-18-13](https://ndlegis.gov/cencode/t59c18.pdf)).

## Do you need a living trust in North Dakota?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in North Dakota](learn.html#how-to-make-a-will-in-north-dakota).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my North Dakota living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does North Dakota have an estate tax?** No.

## More North Dakota guides

- [How to make a will in North Dakota](learn.html#how-to-make-a-will-in-north-dakota)
- [What happens if you die without a will in North Dakota](learn.html#what-happens-if-you-die-without-a-will-in-north-dakota)
- [How to avoid probate in North Dakota](learn.html#how-to-avoid-probate-in-north-dakota)

## Sources

- [N.D.C.C. chapter 59-14](https://ndlegis.gov/cencode/t59c14.pdf): section 59-14-02 (revoking or amending a trust)
- [N.D.C.C. chapter 59-18](https://ndlegis.gov/cencode/t59c18.pdf): section 59-18-13 (certification of trust)

=== how-to-make-a-living-trust-in-alaska
title: How to make a living trust in Alaska
category: Trust guides
date: 2026-12-14
summary: Alaska living trust rules in plain English: changing your trust (not by will), moving your home in and whether you need one.
image: learn-trust-alaska
alt: Tovakin guide to making a living trust in Alaska
cta: Start your Alaska living trust | trust.html
---
An Alaska living trust is revocable unless it expressly says otherwise. One Alaska twist: you can't change your trust through your will. Use the method in the trust, or a signed writing delivered to your trustee.

## Alaska living trust rules at a glance

| Question | Alaska rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it is expressly made irrevocable | [AS 13.36.338](https://www.akleg.gov/basis/statutes.asp#13.36.338) |
| How to change it | The way the trust says, or a signed writing (not a will) delivered to the trustee | [AS 13.36.340](https://www.akleg.gov/basis/statutes.asp#13.36.340) |
| Moving your home in | A new deed recorded with the state recorder's office for your district | |
| State estate tax | None | |

## Signing your Alaska trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A trust made on or after August 30, 2000 is revocable unless it is expressly made irrevocable, when you live in Alaska, sign the trust there, or choose Alaska law ([AS 13.36.338](https://www.akleg.gov/basis/statutes.asp#13.36.338)).

## Changing or revoking the trust

You change or revoke the trust the way it says. Unless the trust makes its method exclusive, you can also sign a writing, other than a will, and deliver it to the trustee during your lifetime ([AS 13.36.340](https://www.akleg.gov/basis/statutes.asp#13.36.340)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the state recorder's office for the district where the home is.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Do you need a living trust in Alaska?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Alaska](learn.html#how-to-make-a-will-in-alaska).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Alaska trust in my will?** No. Use the trust's method or a signed writing delivered to your trustee.

**Can I change my Alaska living trust later?** Yes, unless it is expressly made irrevocable.

**Does Alaska have an estate tax?** No.

## More Alaska guides

- [How to make a will in Alaska](learn.html#how-to-make-a-will-in-alaska)
- [What happens if you die without a will in Alaska](learn.html#what-happens-if-you-die-without-a-will-in-alaska)
- [How to avoid probate in Alaska](learn.html#how-to-avoid-probate-in-alaska)

## Sources

- [AS 13.36.338](https://www.akleg.gov/basis/statutes.asp#13.36.338): presumption that a trust is revocable
- [AS 13.36.340](https://www.akleg.gov/basis/statutes.asp#13.36.340): changing or revoking a revocable trust

=== how-to-make-a-living-trust-in-south-dakota
title: How to make a living trust in South Dakota
category: Trust guides
date: 2026-12-14
summary: South Dakota living trust rules in plain English: making it revocable, moving your home in and recording a certificate of trust.
image: learn-trust-south-dakota
alt: Tovakin guide to making a living trust in South Dakota
cta: Start your South Dakota living trust | trust.html
---
A South Dakota living trust lets you keep control of your property during your life and pass it on without probate. South Dakota also lets your trustee record a sworn certificate of trust for real estate instead of the whole trust.

## South Dakota living trust rules at a glance

| Question | South Dakota rule | Law |
|---|---|---|
| Changing or cancelling it | Make sure the trust expressly says it is revocable | |
| Moving your home in | A new deed recorded with the county register of deeds | |
| Proving the trust | A sworn, notarized certificate of trust | [SDCL 55-4-51](https://sdlegislature.gov/Statutes/55-4-51) |
| Recording the certificate | It can be recorded with the register of deeds and is conclusive proof of what it says | [SDCL 55-4-51.1](https://sdlegislature.gov/Statutes/55-4-51.1) |
| State estate tax | None | |

## Signing your South Dakota trust

Most people sign their trust in front of a notary so banks and title companies accept it easily.

**Make sure it says "revocable."** Your trust should state expressly that you can revoke or amend it, and how.

## Changing or revoking the trust

Follow the method your trust describes for amendments and revocation, and put every change in a signed, dated writing.

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the register of deeds in the county where the home is.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, the trustees can sign a certificate of trust under oath before a notary. It states the trust's name, the settlor, the trustees and their powers, and whether the trust is revocable, without revealing who inherits ([SDCL 55-4-51](https://sdlegislature.gov/Statutes/55-4-51)). It can be recorded with the register of deeds, and until it is amended or revoked it is conclusive proof of what it says, except against someone who knows otherwise ([SDCL 55-4-51.1](https://sdlegislature.gov/Statutes/55-4-51.1)).

## Do you need a living trust in South Dakota?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in South Dakota](learn.html#how-to-make-a-will-in-south-dakota).

## Checklist

- Make sure the trust expressly says it is revocable.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Does a South Dakota living trust need to say it is revocable?** Yes. State it expressly so you can change or cancel it.

**Do I have to record my whole trust?** No. A certificate of trust can be recorded instead.

**Does South Dakota have an estate tax?** No.

## More South Dakota guides

- [How to make a will in South Dakota](learn.html#how-to-make-a-will-in-south-dakota)
- [What happens if you die without a will in South Dakota](learn.html#what-happens-if-you-die-without-a-will-in-south-dakota)
- [How to avoid probate in South Dakota](learn.html#how-to-avoid-probate-in-south-dakota)

## Sources

- [SDCL 55-4-51](https://sdlegislature.gov/Statutes/55-4-51): certificate of trust
- [SDCL 55-4-51.1](https://sdlegislature.gov/Statutes/55-4-51.1): recording a certificate of trust

=== how-to-make-a-living-trust-in-wyoming
title: How to make a living trust in Wyoming
category: Trust guides
date: 2026-12-14
summary: Wyoming living trust rules in plain English: changing your trust, moving your home in, certifications of trust and whether you need one.
image: learn-trust-wyoming
alt: Tovakin guide to making a living trust in Wyoming
cta: Start your Wyoming living trust | trust.html
---
A Wyoming living trust is revocable unless it expressly says otherwise, so you can change it as your life changes. Like any living trust, it only controls property you actually move into it.

## Wyoming living trust rules at a glance

| Question | Wyoming rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [W.S. 4-10-602](https://wyoleg.gov/statutes/compress/title04.pdf) |
| How to change it | The way the trust says, a signed writing, your will, or any method that clearly shows your intent | [W.S. 4-10-602](https://wyoleg.gov/statutes/compress/title04.pdf) |
| Moving your home in | A new deed recorded with the county clerk | |
| Proving the trust to a bank | A certification or affidavit of trust | [W.S. 4-10-1014](https://wyoleg.gov/statutes/compress/title04.pdf) |
| State estate tax | None | |

## Signing your Wyoming trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A Wyoming trust is revocable unless its terms expressly say it is irrevocable, and a power to revoke includes a power to amend unless the trust says otherwise ([W.S. 4-10-602](https://wyoleg.gov/statutes/compress/title04.pdf)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no exclusive method, you can use a signed writing that expressly amends or revokes it, your will, or any other method that shows clear and convincing evidence of your intent ([W.S. 4-10-602](https://wyoleg.gov/statutes/compress/title04.pdf)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the clerk of the county where the home is.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification or affidavit of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. Someone who demands the whole trust without good faith can be liable for damages ([W.S. 4-10-1014](https://wyoleg.gov/statutes/compress/title04.pdf)).

## Do you need a living trust in Wyoming?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Wyoming](learn.html#how-to-make-a-will-in-wyoming).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Wyoming living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does Wyoming have an estate tax?** No.

## More Wyoming guides

- [How to make a will in Wyoming](learn.html#how-to-make-a-will-in-wyoming)
- [What happens if you die without a will in Wyoming](learn.html#what-happens-if-you-die-without-a-will-in-wyoming)
- [How to avoid probate in Wyoming](learn.html#how-to-avoid-probate-in-wyoming)

## Sources

- [Wyoming Statutes Title 4](https://wyoleg.gov/statutes/compress/title04.pdf): sections 4-10-602 (revoking or amending a trust) and 4-10-1014 (certification of trust)

=== how-to-make-a-living-trust-in-district-of-columbia
title: How to make a living trust in Washington, DC
category: Trust guides
date: 2026-12-14
summary: DC living trust rules in plain English: changing your trust, moving your home in, certifications of trust and whether you need one.
image: learn-trust-district-of-columbia
alt: Tovakin guide to making a living trust in Washington, DC
cta: Start your DC living trust | trust.html
---
A DC living trust made on or after March 10, 2004 is revocable unless it expressly says otherwise. Like any living trust, it only controls property you actually move into it.

## Washington, DC living trust rules at a glance

| Question | Washington, DC rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [D.C. Code 19-1306.02](https://code.dccouncil.gov/us/dc/council/code/sections/19-1306.02) |
| How to change it | The way the trust says, a later will that refers to it, or any method that clearly shows your intent | [D.C. Code 19-1306.02](https://code.dccouncil.gov/us/dc/council/code/sections/19-1306.02) |
| Moving your home in | A new deed recorded with the DC Recorder of Deeds | |
| Proving the trust to a bank | A certification of trust | [D.C. Code 19-1310.13](https://code.dccouncil.gov/us/dc/council/code/sections/19-1310.13) |

## Signing your Washington, DC trust

Most people sign their trust in front of a notary so banks and title companies accept it easily. A DC trust made on or after March 10, 2004 is revocable unless its terms expressly say it is irrevocable ([D.C. Code 19-1306.02](https://code.dccouncil.gov/us/dc/council/code/sections/19-1306.02)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no exclusive method, you can also use a later will or codicil that expressly refers to the trust, or any other method that shows clear and convincing evidence of your intent ([D.C. Code 19-1306.02](https://code.dccouncil.gov/us/dc/council/code/sections/19-1306.02)).

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the DC Recorder of Deeds. Ask the Recorder's office about transfer and recordation tax forms, and check that your homestead deduction carries over.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states and DC. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. Someone who demands the whole trust without good faith can be liable for damages ([D.C. Code 19-1310.13](https://code.dccouncil.gov/us/dc/council/code/sections/19-1310.13)).

## Do you need a living trust in Washington, DC?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in DC](learn.html#how-to-make-a-will-in-district-of-columbia).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my DC living trust later?** Yes, unless it expressly says it is irrevocable.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

## More Washington, DC guides

- [How to make a will in Washington, DC](learn.html#how-to-make-a-will-in-district-of-columbia)
- [What happens if you die without a will in Washington, DC](learn.html#what-happens-if-you-die-without-a-will-in-district-of-columbia)
- [How to avoid probate in Washington, DC](learn.html#how-to-avoid-probate-in-district-of-columbia)

## Sources

- [D.C. Code 19-1306.02](https://code.dccouncil.gov/us/dc/council/code/sections/19-1306.02): revoking or amending a trust
- [D.C. Code 19-1310.13](https://code.dccouncil.gov/us/dc/council/code/sections/19-1310.13): certification of trust

=== how-to-make-a-will-in-hawaii
title: How to make a will in Hawaii
category: State guides
date: 2026-12-14
summary: Hawaii will rules in plain English: two witnesses, handwritten wills, self-proved wills and small estate affidavits.
image: learn-state-hawaii
alt: Tovakin guide to making a will in Hawaii
cta: Start your Hawaii will free | will.html
---
A Hawaii will is valid without a lawyer if you are 18 or older and of sound mind, you sign it, and two witnesses sign within a reasonable time after seeing you sign or acknowledge it. Hawaii also accepts handwritten wills.

## Hawaii will rules at a glance

| Requirement | Hawaii rule | Law |
|---|---|---|
| Who can make a will | Anyone 18 or older of sound mind | [HRS 560:2-501](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0501.htm) |
| Signing | You sign, or someone signs your name in your conscious presence at your direction | [HRS 560:2-502](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0502.htm) |
| Witnesses | At least two, who each sign within a reasonable time after seeing you sign or acknowledge the will | [HRS 560:2-502](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0502.htm) |
| Notary | Not required. Used only to make the will self-proved | [HRS 560:2-504](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0504.htm) |
| Handwritten will | Valid without witnesses if the signature and main provisions are in your handwriting | [HRS 560:2-502](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0502.htm) |
| Gifts to a witness | An interested witness does not make the will or any gift invalid | [HRS 560:2-505](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0505.htm) |

## Who can make a will, and who can witness it

You can make a Hawaii will if you are 18 or older and of sound mind.

Sign the will, or have someone sign your name in your conscious presence and at your direction. At least two witnesses must each see you sign, or hear you acknowledge your signature or the will, and then sign within a reasonable time. Anyone generally competent to be a witness can serve.

**Pick witnesses who get nothing under your will.** Hawaii does not void a gift to a witness, but witnesses who receive nothing make the will harder to challenge.

## What "self-proved" means

A self-proved will can be admitted to probate without anyone testifying about the signing. You and your witnesses sign acknowledgments and affidavits in front of a notary or another officer who can give oaths, who adds a certificate under seal. You can do this at the signing or any time later ([HRS 560:2-504](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0504.htm)).

**Tip:** Bring your witnesses and a notary together once, and do the signing and the self-proving at the same sitting.

## Handwritten wills in Hawaii

Hawaii accepts a holographic will, witnessed or not, if your signature and the will's main provisions are in your own handwriting ([HRS 560:2-502](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0502.htm)). Handwritten wills often leave out key details, so a typed, witnessed will is easier for your family to use.

## Probate, small estates and estate tax

**Small estates.** If the gross estate in Hawaii is worth $100,000 or less, a successor can collect property with an affidavit and a death certificate, as long as no probate case is pending. Vehicles registered in the person's name can be transferred this way whatever their value ([HRS 560:3-1201](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0003-1201.htm)).

**Estate tax.** Hawaii has its own estate tax for larger estates. Check the current exclusion amount with the Hawaii Department of Taxation.

**Will or living trust in Hawaii?** A will goes through probate after you die. A funded [living trust](living-trust.html) generally skips probate and stays private. Read [how to make a living trust in Hawaii](learn.html#how-to-make-a-living-trust-in-hawaii).

**Keeping your will current.** Divorce or annulment revokes gifts to a former spouse and the former spouse's relatives, and removes them as executor, trustee or guardian, unless the will or a court order says otherwise ([HRS 560:2-804](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0804.htm)).

## Signing checklist

- Print your final will and check every name and who gets what.
- Line up two adult witnesses who receive nothing under the will.
- If you want the will self-proved, book a notary for the same meeting.
- Sign the will in front of both witnesses.
- Each witness signs the will.
- You and your witnesses sign the self-proving affidavit in front of the notary.
- Store the original where your personal representative can find it.

Your download comes with step-by-step [signing instructions](signing.html) for Hawaii.

## Frequently asked questions

**Does a will have to be notarized in Hawaii?** No. A notary is needed only to make the will self-proved.

**How many witnesses does a Hawaii will need?** At least two.

**Is a handwritten will valid in Hawaii?** Yes, if your signature and the main provisions are in your own handwriting.

## More Hawaii guides

- [How to make a living trust in Hawaii](learn.html#how-to-make-a-living-trust-in-hawaii)
- [What happens if you die without a will in Hawaii](learn.html#what-happens-if-you-die-without-a-will-in-hawaii)
- [How to avoid probate in Hawaii](learn.html#how-to-avoid-probate-in-hawaii)

## Sources

- [HRS 560:2-501](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0501.htm): who may make a will
- [HRS 560:2-502](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0502.htm): signing, witnesses and handwritten wills
- [HRS 560:2-504](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0504.htm): self-proved wills
- [HRS 560:2-505](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0505.htm): who may witness
- [HRS 560:2-804](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0804.htm): effect of divorce
- [HRS 560:3-1201](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0003-1201.htm): small estates

=== how-to-make-a-living-trust-in-hawaii
title: How to make a living trust in Hawaii
category: Trust guides
date: 2026-12-14
summary: Hawaii living trust rules in plain English: changing your trust in writing, moving your home in, certifications of trust and whether you need one.
image: learn-trust-hawaii
alt: Tovakin guide to making a living trust in Hawaii
cta: Start your Hawaii living trust | trust.html
---
A Hawaii living trust made on or after January 1, 2022 is revocable unless it expressly says otherwise. If your trust doesn't say how to change it, Hawaii requires the change to be in a signed writing.

## Hawaii living trust rules at a glance

| Question | Hawaii rule | Law |
|---|---|---|
| Can you change or cancel it | Yes, unless it expressly says it is irrevocable | [HRS 554D-602](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0554D/HRS_0554D-0602.htm) |
| How to change it | The way the trust says, or a signed writing that clearly shows your intent | [HRS 554D-602](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0554D/HRS_0554D-0602.htm) |
| Moving your home in | A new deed recorded with the Bureau of Conveyances, or the Land Court for registered land | |
| Proving the trust to a bank | A certification of trust | [HRS 554D-1013](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0554D/HRS_0554D-1013.htm) |
| State estate tax | Yes, for larger estates | |

## Signing your Hawaii trust

Most people sign their trust in front of a notary so banks, title companies and the Bureau of Conveyances accept it easily. A Hawaii trust made on or after January 1, 2022 is revocable unless its terms expressly say it is irrevocable ([HRS 554D-602](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0554D/HRS_0554D-0602.htm)).

## Changing or revoking the trust

You change or revoke the trust the way it says. If it names no method, you can use any written and signed method that shows clear and convincing evidence of your intent ([HRS 554D-602](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0554D/HRS_0554D-0602.htm)). In a joint trust, each spouse can revoke or amend the part they contributed, and the trustee must tell the other.

## Moving your home into the trust

You sign a new deed from yourself to yourself as trustee and record it with the Bureau of Conveyances. If your home is Land Court registered land, it is filed with the Land Court instead. Check with your county real property assessment office that your home exemption carries over after the transfer.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Bank accounts and other property

Your bank or brokerage retitles each account in the trust's name or opens a new trust account. Retirement accounts usually stay in your name with beneficiaries named on them. Belongings are moved with a written assignment. See [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Showing banks your trust

Instead of your whole trust, a trustee can give a certification of trust that confirms the trust exists, who the trustee is and what they can do, without revealing who inherits. Someone who demands the whole trust without good faith can be liable for damages ([HRS 554D-1013](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0554D/HRS_0554D-1013.htm)).

## Estate tax

Hawaii has its own estate tax for larger estates. A revocable living trust doesn't reduce estate tax on its own, because you still control the property. Check the current exclusion amount with the Hawaii Department of Taxation.

## Do you need a living trust in Hawaii?

A will goes through probate after you die. A funded living trust generally skips probate, keeps your plan private, and lets your successor trustee step in if you can't manage your affairs. If a will is enough for you, see [how to make a will in Hawaii](learn.html#how-to-make-a-will-in-hawaii).

## Checklist

- Decide who will be successor trustee and who inherits.
- Sign your trust, ideally in front of a notary.
- Sign and record a deed moving your home into the trust.
- Retitle bank and brokerage accounts, or open trust accounts.
- Sign an assignment for personal belongings.
- Sign a pour-over will to catch anything left outside the trust.

## Frequently asked questions

**Can I change my Hawaii living trust later?** Yes, unless it expressly says it is irrevocable. Put every change in a signed writing.

**Do I have to show the bank my whole trust?** No. A certification of trust is usually enough.

**Does a living trust avoid Hawaii estate tax?** No. A revocable trust doesn't reduce estate tax on its own.

## More Hawaii guides

- [How to make a will in Hawaii](learn.html#how-to-make-a-will-in-hawaii)
- [What happens if you die without a will in Hawaii](learn.html#what-happens-if-you-die-without-a-will-in-hawaii)
- [How to avoid probate in Hawaii](learn.html#how-to-avoid-probate-in-hawaii)

## Sources

- [HRS 554D-602](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0554D/HRS_0554D-0602.htm): revoking or amending a trust
- [HRS 554D-1013](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0554D/HRS_0554D-1013.htm): certification of trust

=== how-much-does-a-will-cost
title: How much does a will cost?
category: Wills
date: 2026-12-14
summary: What you actually pay for a will: lawyer fees, online services, witnesses and notaries, and what a Tovakin will costs.
image: learn-cost-will
alt: Illustration of a will with a price badge
cta: Start your will free | will.html
related: do-i-need-a-lawyer-to-make-a-will, planning-for-your-pets, will-vs-living-trust
---
A will can cost anything from the price of a notary's stamp to several thousand dollars. What you pay depends mostly on who prepares it, and much less on what the law requires, because the legal requirements are the same either way.

## What the law requires costs little

Every state sets the same basic steps for a valid will: you sign it, and in most states two adult witnesses sign too. Witnesses don't charge anything. A notary is optional in most states and is used only to make the will "self-proved," which makes probate easier. Notary fees are set by each state and are usually small. Each [state guide](learn.html) explains exactly what your state requires.

## The three ways to make a will

| Option | What you pay for | Typical trade-offs |
|---|---|---|
| Lawyer | Advice and drafting, usually a flat fee or an hourly rate | Most expensive; worth it for complex situations |
| Online will service | A document built from your answers | Low cost; you follow the signing steps yourself |
| Write it yourself | Nothing but your time | Easy to get the wording or signing wrong |

**Lawyers.** Estate planning lawyers usually charge a flat fee for a will, and fees vary widely by city and by how complicated your situation is. Ask for a quote up front, and ask what it includes, such as powers of attorney or a later update.

**Online services.** You answer questions and the service builds the document for your state. The price usually covers the will and signing instructions.

**Writing it yourself.** A will you write from scratch costs nothing, but mistakes in wording or signing can make it fail. Handwritten wills are valid in some states but not others.

## What a Tovakin will costs

- **Answering the questions and previewing your will is free.** You pay only when you're ready to download.
- **A Last Will and Testament is $119**, a one-time price.
- **The Will Package starts at $199** and adds other documents to your will.
- **Every purchase has a 30-day money-back guarantee.**
- **Changes later:** a codicil to update your will is $49.

See all prices on the [documents and pricing page](pricing.html).

## Costs people forget

- **Notary fees**, if you make your will self-proved.
- **Updating your will** after a marriage, divorce, new child or move to another state.
- **Probate after you die.** A will doesn't avoid probate. A [living trust](living-trust.html) can, and costs more up front. See [how much a living trust costs](learn.html#how-much-does-a-living-trust-cost).
- **Not having a will at all.** Your state's law then decides who inherits. See [what happens if you die without a will](learn.html) in your state, using the state guide picker.

## Frequently asked questions

**Is a cheap will still legal?** Yes. A will is valid if it meets your state's signing rules, whatever it cost to prepare.

**Do I have to pay to have my will notarized?** Only if you choose to make it self-proved. Most states don't require a notary.

**How much does it cost to change a will?** You can sign a codicil, a short amendment, or make a new will. Tovakin's codicil is $49.

=== do-i-need-a-lawyer-to-make-a-will
title: Do I need a lawyer to make a will?
category: Wills
date: 2026-12-14
summary: No state requires a lawyer to make a valid will. Here's when doing it yourself works well, and when a lawyer is worth paying for.
image: learn-lawyer-will
alt: Illustration of a will with a question badge
cta: Start your will free | will.html
related: how-much-does-a-will-cost, choosing-an-executor
---
No. No state requires a lawyer to make a will. A will is valid if you have the legal capacity to make one and you sign it the way your state requires, usually in front of two witnesses. Whether a lawyer is worth paying for depends on how complicated your situation is.

## What makes a will valid

The rules are set by each state, but they follow the same pattern:

- You are an adult, usually 18 or older, and of sound mind.
- The will is in writing and you sign it.
- In most states, two adult witnesses sign it too.
- A notary is optional in most states, and makes the will easier to prove in probate.

A lawyer's signature isn't on that list. Each of our [state will guides](learn.html) explains your state's exact rules.

## When doing it yourself works well

- You want to leave your property to your spouse, children or a few people or charities.
- You want to name an executor and a guardian for your children.
- Your property is mostly a home, bank and retirement accounts, and personal belongings.
- You don't expect anyone to challenge your will.

## When a lawyer is worth it

- **You own a business** or a share of one, and need a succession plan.
- **You expect a challenge**, for example from a family member you are leaving out.
- **You have a child or relative with special needs** who receives government benefits. A special needs trust needs careful drafting.
- **Your estate may owe estate tax**, federal or state.
- **You own property in another country.**
- **Your family is complicated**, such as a blended family with competing expectations.
- **You have questions about your own situation.** Online services, including Tovakin, can't give legal advice.

## The risks of doing it yourself

Most problems with do-it-yourself wills come from the signing, not the wording: too few witnesses, a witness who also inherits, or a missing signature. Follow your state's signing steps exactly. If you use Tovakin, your download comes with step-by-step [signing instructions](signing.html) for your state.

## Frequently asked questions

**Is an online will legally valid?** Yes, if you sign it the way your state requires. The law looks at how a will is signed, not who prepared it.

**Can I write my own will by hand?** Some states accept a will written entirely in your own handwriting without witnesses. Many don't. Check your [state guide](learn.html).

**What if I die without a will?** Your state's law decides who inherits. See [what happens if you die without a will](learn.html) in your state, using the state guide picker.

**Can I make a living trust without a lawyer?** Yes, in many situations. See [Can you make a living trust without a lawyer?](learn.html#can-you-make-a-living-trust-without-a-lawyer)

=== what-happens-if-you-die-without-a-will-in-texas
title: What happens if you die without a will in Texas
category: No-will guides
date: 2026-12-14
summary: Who inherits in Texas when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-texas
alt: Tovakin guide to what happens without a will in Texas
cta: Start your Texas will free | will.html
---
If you die without a will in Texas, the Estates Code decides who inherits your probate property. Texas splits the answer in two: your community property follows one set of rules and your separate property follows another, so your spouse may share your estate with your children or even your parents.

## Who inherits in Texas without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse gets all community property. For separate property, your spouse gets all personal property and half of your land. The other half of the land goes to your parents, brothers and sisters, or their descendants, and to your spouse only if none survive. |
| Spouse and children who are all also your spouse's | Your spouse gets all community property. Of your separate property, your spouse gets one-third of the personal property and the right to use one-third of your land for life; your children get the rest. |
| Spouse and a child from another relationship | Your spouse keeps their own half of the community property, and your half goes to your children. Separate property is split as in the row above. |
| Children, no spouse | Your children inherit everything equally. A deceased child's share goes to that child's descendants. |
| No spouse or children | Your parents inherit equally. If only one parent survives, that parent gets half and your brothers and sisters (or their descendants) get half. |
| No spouse, children or parents | Your brothers and sisters and their descendants, then your grandparents' families, half on each side. |

**Community property matters.** Texas is a [community property state](learn.html#community-property-states). Property earned during marriage is usually community property, and property you owned before marriage or received as a gift or inheritance is usually separate property.

These rules come from [Texas Estates Code chapter 201](https://statutes.capitol.texas.gov/docviewer/?docName=ES.201.htm). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Texas law doesn't provide for an unmarried partner, friends, stepchildren you haven't adopted, or charities. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Texas](learn.html#how-to-make-a-will-in-texas) for Texas's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Texas?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Texas?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Texas guides

- [How to make a will in Texas](learn.html#how-to-make-a-will-in-texas)
- [How to make a living trust in Texas](learn.html#how-to-make-a-living-trust-in-texas)
- [How to avoid probate in Texas](learn.html#how-to-avoid-probate-in-texas)

## Sources

- [Texas Estates Code chapter 201](https://statutes.capitol.texas.gov/docviewer/?docName=ES.201.htm): sections 201.001 to 201.003 (who inherits)

=== what-happens-if-you-die-without-a-will-in-new-york
title: What happens if you die without a will in New York
category: No-will guides
date: 2026-12-14
summary: Who inherits in New York when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-new-york
alt: Tovakin guide to what happens without a will in New York
cta: Start your New York will free | will.html
---
If you die without a will in New York, Estates, Powers and Trusts Law 4-1.1 decides who inherits. A surviving spouse comes first, but if you also have children, your spouse gets only $50,000 plus half of the rest.

## Who inherits in New York without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse inherits everything, even if your parents are alive. |
| Spouse and children | Your spouse gets $50,000 plus half of the rest. Your children share the other half. |
| Children, no spouse | Your children inherit everything. A deceased child's share goes to that child's descendants. |
| No spouse or children | Your parents inherit everything. |
| No spouse, children or parents | Your brothers and sisters and their descendants, then your grandparents' families, half on each side. |

These rules come from [EPTL 4-1.1](https://www.nysenate.gov/legislation/laws/EPT/4-1.1). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, New York law doesn't provide for an unmarried partner, friends, stepchildren you haven't adopted, or charities. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in New York](learn.html#how-to-make-a-will-in-new-york) for New York's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in New York?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in New York?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More New York guides

- [How to make a will in New York](learn.html#how-to-make-a-will-in-new-york)
- [How to make a living trust in New York](learn.html#how-to-make-a-living-trust-in-new-york)
- [How to avoid probate in New York](learn.html#how-to-avoid-probate-in-new-york)

## Sources

- [EPTL 4-1.1](https://www.nysenate.gov/legislation/laws/EPT/4-1.1): who inherits without a will

=== what-happens-if-you-die-without-a-will-in-michigan
title: What happens if you die without a will in Michigan
category: No-will guides
date: 2026-12-14
summary: Who inherits in Michigan when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-michigan
alt: Tovakin guide to what happens without a will in Michigan
cta: Start your Michigan will free | will.html
---
If you die without a will in Michigan, the Estates and Protected Individuals Code decides who inherits. Your spouse usually gets a set dollar amount plus a share of the rest. The law's base amounts are $150,000 and $100,000, raised each year for inflation.

## Who inherits in Michigan without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children or parents | Your spouse inherits everything. |
| Spouse and children who are all also your spouse's | Your spouse gets the inflation-adjusted $150,000 amount plus half of the rest. Your children share the other half. |
| Spouse and parents, no children | Your spouse gets the inflation-adjusted $150,000 amount plus three-quarters of the rest. Your parents get the remaining quarter. |
| Spouse and a child from another relationship | Your spouse gets the inflation-adjusted $100,000 amount plus half of the rest, if none of your children are your spouse's. If some are, the $150,000 amount applies. |
| Children, no spouse | Your children and their descendants inherit everything. |
| No spouse or children | Your parents, then your brothers and sisters and their descendants, then your grandparents' families, half on each side. |

**The dollar amounts change.** Michigan raises the base amounts every year for inflation, using a cost-of-living factor published by the Department of Treasury ([MCL 700.1210](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-1210)).

These rules come from [MCL 700.2102](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2102). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Michigan law doesn't provide for an unmarried partner, friends, stepchildren you haven't adopted, or charities. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Michigan](learn.html#how-to-make-a-will-in-michigan) for Michigan's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Michigan?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Michigan?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Michigan guides

- [How to make a will in Michigan](learn.html#how-to-make-a-will-in-michigan)
- [How to make a living trust in Michigan](learn.html#how-to-make-a-living-trust-in-michigan)
- [How to avoid probate in Michigan](learn.html#how-to-avoid-probate-in-michigan)

## Sources

- [MCL 700.2102](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2102): the spouse's share
- [MCL 700.2103](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-2103): other heirs
- [MCL 700.1210](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-1210): inflation adjustment

=== what-happens-if-you-die-without-a-will-in-virginia
title: What happens if you die without a will in Virginia
category: No-will guides
date: 2026-12-14
summary: Who inherits in Virginia when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-virginia
alt: Tovakin guide to what happens without a will in Virginia
cta: Start your Virginia will free | will.html
---
If you die without a will in Virginia, Code of Virginia 64.2-200 decides who inherits. Your spouse inherits everything unless you have a child who is not also your spouse's child.

## Who inherits in Virginia without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse inherits everything. |
| Spouse and children who are all also your spouse's | Your spouse inherits everything. |
| Spouse and a child from another relationship | Your spouse gets one-third. Your children and their descendants get two-thirds. |
| Children, no spouse | Your children and their descendants inherit everything. |
| No spouse or children | Your parents, then your brothers and sisters and their descendants. |
| No close family | Half to each parent's side of the family, then your last spouse's relatives if you were still married when that spouse died, then the state. |

**Real estate and personal property follow the same rules.** Personal property passes to the same people, in the same shares, as real estate ([64.2-201](https://law.lis.virginia.gov/vacode/title64.2/chapter2/section64.2-201/)).

These rules come from [Code of Virginia 64.2-200](https://law.lis.virginia.gov/vacode/title64.2/chapter2/section64.2-200/). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Virginia law doesn't provide for an unmarried partner, friends or charities. Your last spouse's relatives inherit only if you have no relatives of your own, and otherwise your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Virginia](learn.html#how-to-make-a-will-in-virginia) for Virginia's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Virginia?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Virginia?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Virginia guides

- [How to make a will in Virginia](learn.html#how-to-make-a-will-in-virginia)
- [How to make a living trust in Virginia](learn.html#how-to-make-a-living-trust-in-virginia)
- [How to avoid probate in Virginia](learn.html#how-to-avoid-probate-in-virginia)

## Sources

- [Code of Virginia 64.2-200](https://law.lis.virginia.gov/vacode/title64.2/chapter2/section64.2-200/): who inherits real estate
- [Code of Virginia 64.2-201](https://law.lis.virginia.gov/vacode/title64.2/chapter2/section64.2-201/): who inherits personal property

=== what-happens-if-you-die-without-a-will-in-washington
title: What happens if you die without a will in Washington
place: Washington
category: No-will guides
date: 2026-12-14
summary: Who inherits in Washington when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-washington
alt: Tovakin guide to what happens without a will in Washington
cta: Start your Washington will free | will.html
---
If you die without a will in Washington, RCW 11.04.015 decides who inherits. Your spouse or registered domestic partner gets all of your share of community property, but may share your separate property with your children, parents or siblings.

## Who inherits in Washington without a will

| Your family when you die | Who inherits |
|---|---|
| Community property | Your spouse or registered domestic partner gets your share of all community property, whoever else survives. |
| Separate property, with children | Your spouse or partner gets half. Your children and their descendants get half. |
| Separate property, no children but a parent or sibling | Your spouse or partner gets three-quarters. Your parents, or if none, your brothers and sisters and their descendants, get a quarter. |
| Separate property, no children, parents or siblings | Your spouse or partner gets everything. |
| No spouse or partner | Your children, then parents, then brothers and sisters and their descendants, then grandparents, then aunts, uncles and cousins. |

**Community property matters.** Washington is a [community property state](learn.html#community-property-states). Property earned during marriage is usually community property; property owned before marriage or received as a gift or inheritance is usually separate.

These rules come from [RCW 11.04.015](https://app.leg.wa.gov/rcw/default.aspx?cite=11.04.015). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Washington law doesn't provide for an unmarried partner, friends, stepchildren you haven't adopted, or charities. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Washington](learn.html#how-to-make-a-will-in-washington) for Washington's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Washington?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Washington?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Washington guides

- [How to make a will in Washington](learn.html#how-to-make-a-will-in-washington)
- [How to make a living trust in Washington](learn.html#how-to-make-a-living-trust-in-washington)
- [How to avoid probate in Washington](learn.html#how-to-avoid-probate-in-washington)

## Sources

- [RCW 11.04.015](https://app.leg.wa.gov/rcw/default.aspx?cite=11.04.015): who inherits without a will

=== what-happens-if-you-die-without-a-will-in-tennessee
title: What happens if you die without a will in Tennessee
category: No-will guides
date: 2026-12-14
summary: Who inherits in Tennessee when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-tennessee
alt: Tovakin guide to what happens without a will in Tennessee
cta: Start your Tennessee will free | will.html
---
If you die without a will in Tennessee, Tennessee Code 31-2-104 decides who inherits. If you are married with children, your spouse gets one-third or a child's share, whichever is larger.

## Who inherits in Tennessee without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse inherits everything. |
| Spouse and children | Your spouse gets one-third or an equal child's share, whichever is larger. Your children share the rest. |
| Children, no spouse | Your children inherit everything. A deceased child's share goes to that child's descendants. |
| No spouse or children | Your parents inherit equally. |
| No spouse, children or parents | Your brothers and sisters and their descendants, then your grandparents' families, half on each side. |

**An example.** With a spouse and two children, your spouse gets one-third and each child gets one-third. With a spouse and four children, your spouse still gets one-third, and the children share two-thirds.

These rules come from [Tennessee Code 31-2-104](https://law.justia.com/codes/tennessee/title-31/chapter-2/section-31-2-104/). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Tennessee law doesn't provide for an unmarried partner, friends, stepchildren you haven't adopted, or charities. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Tennessee](learn.html#how-to-make-a-will-in-tennessee) for Tennessee's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Tennessee?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Tennessee?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Tennessee guides

- [How to make a will in Tennessee](learn.html#how-to-make-a-will-in-tennessee)
- [How to make a living trust in Tennessee](learn.html#how-to-make-a-living-trust-in-tennessee)
- [How to avoid probate in Tennessee](learn.html#how-to-avoid-probate-in-tennessee)

## Sources

- [Tennessee Code 31-2-104](https://law.justia.com/codes/tennessee/title-31/chapter-2/section-31-2-104/): who inherits without a will

=== what-happens-if-you-die-without-a-will-in-massachusetts
title: What happens if you die without a will in Massachusetts
category: No-will guides
date: 2026-12-14
summary: Who inherits in Massachusetts when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-massachusetts
alt: Tovakin guide to what happens without a will in Massachusetts
cta: Start your Massachusetts will free | will.html
---
If you die without a will in Massachusetts, the Massachusetts Uniform Probate Code decides who inherits. Your spouse inherits everything in many families, but shares with your parents or children in others.

## Who inherits in Massachusetts without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children or parents | Your spouse inherits everything. |
| Spouse and children who are all your spouse's, and your spouse has no other children | Your spouse inherits everything. |
| Spouse and parents, no children | Your spouse gets $200,000 plus three-quarters of the rest. Your parents get the remaining quarter. |
| Spouse has children from another relationship | Your spouse gets $100,000 plus half of the rest. Your children share the other half. |
| You have a child from another relationship | Your spouse gets $100,000 plus half of the rest. Your children share the other half. |
| No spouse | Your children, then parents, then brothers and sisters and their descendants, then your nearest relatives. |

These rules come from [M.G.L. c. 190B, s. 2-102](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-102). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Massachusetts law doesn't provide for an unmarried partner, friends, stepchildren you haven't adopted, or charities. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Massachusetts](learn.html#how-to-make-a-will-in-massachusetts) for Massachusetts's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Massachusetts?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Massachusetts?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Massachusetts guides

- [How to make a will in Massachusetts](learn.html#how-to-make-a-will-in-massachusetts)
- [How to make a living trust in Massachusetts](learn.html#how-to-make-a-living-trust-in-massachusetts)
- [How to avoid probate in Massachusetts](learn.html#how-to-avoid-probate-in-massachusetts)

## Sources

- [M.G.L. c. 190B, s. 2-102](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-102): the spouse's share
- [M.G.L. c. 190B, s. 2-103](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section2-103): other heirs

=== what-happens-if-you-die-without-a-will-in-indiana
title: What happens if you die without a will in Indiana
category: No-will guides
date: 2026-12-14
summary: Who inherits in Indiana when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-indiana
alt: Tovakin guide to what happens without a will in Indiana
cta: Start your Indiana will free | will.html
---
If you die without a will in Indiana, Indiana Code 29-1-2-1 decides who inherits. Your spouse shares with your children or parents, and a second spouse with no children of your own together can receive much less of your real estate.

## Who inherits in Indiana without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse and children | Your spouse gets half. Your children and their descendants get half. |
| Spouse and parents, no children | Your spouse gets three-quarters. Your parents get a quarter. |
| Spouse, no children or parents | Your spouse inherits everything. |
| Second spouse with no children together, and your children from a prior marriage | Your spouse still gets half of your personal property, but only 25% of the net value of your real estate. Your children get the real estate. |
| Children, no spouse | Your children and their descendants inherit everything. |
| No spouse or children | Your parents and brothers and sisters share, with each parent getting at least a quarter. Then nieces and nephews, then grandparents, then your aunts' and uncles' descendants. |

These rules come from [Indiana Code 29-1-2-1](https://law.justia.com/codes/indiana/title-29/article-1/chapter-2/section-29-1-2-1/). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Indiana law doesn't provide for an unmarried partner, friends, stepchildren you haven't adopted, or charities. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Indiana](learn.html#how-to-make-a-will-in-indiana) for Indiana's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Indiana?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Indiana?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Indiana guides

- [How to make a will in Indiana](learn.html#how-to-make-a-will-in-indiana)
- [How to make a living trust in Indiana](learn.html#how-to-make-a-living-trust-in-indiana)
- [How to avoid probate in Indiana](learn.html#how-to-avoid-probate-in-indiana)

## Sources

- [Indiana Code 29-1-2-1](https://law.justia.com/codes/indiana/title-29/article-1/chapter-2/section-29-1-2-1/): who inherits without a will

=== what-happens-if-you-die-without-a-will-in-maryland
title: What happens if you die without a will in Maryland
category: No-will guides
date: 2026-12-14
summary: Who inherits in Maryland when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-maryland
alt: Tovakin guide to what happens without a will in Maryland
cta: Start your Maryland will free | will.html
---
If you die without a will in Maryland, the Estates and Trusts Article decides who inherits. Your spouse or registered domestic partner often inherits everything, but shares with your children if any are minors or not your spouse's.

## Who inherits in Maryland without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse and a minor child | Your spouse or partner gets half. Your children and their descendants get half. |
| Spouse and adult children, some not your spouse's | Your spouse or partner gets the first $100,000 plus half of the rest. Your children share the other half. |
| Spouse, with or without adult children who are all your spouse's | Your spouse or partner inherits everything, even if your parents are alive. |
| No spouse or partner | Your children and their descendants, then your parents, then your brothers and sisters and their descendants, then grandparents' families. |
| No blood relatives | Your stepchildren, if any, before the state. |

These rules come from [Est. & Trusts 3-102](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=3-102&enactments=false). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Maryland law doesn't provide for an unmarried partner, friends or charities. Stepchildren you haven't adopted inherit only if you have no blood relatives at all.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Maryland](learn.html#how-to-make-a-will-in-maryland) for Maryland's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Maryland?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Maryland?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Maryland guides

- [How to make a will in Maryland](learn.html#how-to-make-a-will-in-maryland)
- [How to make a living trust in Maryland](learn.html#how-to-make-a-living-trust-in-maryland)
- [How to avoid probate in Maryland](learn.html#how-to-avoid-probate-in-maryland)

## Sources

- [Est. & Trusts 3-102](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=3-102&enactments=false): the spouse's share
- [Est. & Trusts 3-104](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=3-104&enactments=false): other heirs, including stepchildren

=== what-happens-if-you-die-without-a-will-in-wisconsin
title: What happens if you die without a will in Wisconsin
category: No-will guides
date: 2026-12-14
summary: Who inherits in Wisconsin when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-wisconsin
alt: Tovakin guide to what happens without a will in Wisconsin
cta: Start your Wisconsin will free | will.html
---
If you die without a will in Wisconsin, Wisconsin Statute 852.01 decides who inherits. Your spouse or domestic partner inherits everything unless you have a child who is not also your spouse's.

## Who inherits in Wisconsin without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse or partner inherits everything, even if your parents are alive. |
| Spouse and children who are all also your spouse's | Your spouse or partner inherits everything. |
| Spouse and a child from another relationship | Your spouse keeps their own half of marital property and gets half of your other property. Your children get your half of marital property and the rest of your other property. |
| Children, no spouse | Your children and their descendants inherit everything. |
| No spouse or children | Your parents, then your brothers and sisters and their descendants, then your grandparents' families, half on each side. |

**Marital property matters.** Wisconsin is a marital property state, its version of [community property](learn.html#community-property-states).

These rules come from [Wisconsin Statutes 852.01](https://docs.legis.wisconsin.gov/document/statutes/852.01). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Wisconsin law doesn't provide for an unmarried partner, friends, stepchildren you haven't adopted, or charities. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Wisconsin](learn.html#how-to-make-a-will-in-wisconsin) for Wisconsin's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Wisconsin?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Wisconsin?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Wisconsin guides

- [How to make a will in Wisconsin](learn.html#how-to-make-a-will-in-wisconsin)
- [How to make a living trust in Wisconsin](learn.html#how-to-make-a-living-trust-in-wisconsin)
- [How to avoid probate in Wisconsin](learn.html#how-to-avoid-probate-in-wisconsin)

## Sources

- [Wisconsin Statutes 852.01](https://docs.legis.wisconsin.gov/document/statutes/852.01): who inherits without a will

=== what-happens-if-you-die-without-a-will-in-south-carolina
title: What happens if you die without a will in South Carolina
category: No-will guides
date: 2026-12-14
summary: Who inherits in South Carolina when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-south-carolina
alt: Tovakin guide to what happens without a will in South Carolina
cta: Start your South Carolina will free | will.html
---
If you die without a will in South Carolina, the South Carolina Probate Code decides who inherits. The rule is simple: your spouse gets everything if you have no children, and half if you do.

## Who inherits in South Carolina without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse inherits everything, even if your parents are alive. |
| Spouse and children | Your spouse gets half. Your children and their descendants get half. |
| Children, no spouse | Your children and their descendants inherit everything. |
| No spouse or children | Your parents, then your brothers and sisters and their descendants. |
| No close family | Half to each side of the family, starting with your grandparents and their descendants. |

These rules come from [S.C. Code Title 62, Chapter 2](https://www.scstatehouse.gov/code/t62c002.php). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, South Carolina law doesn't provide for an unmarried partner, friends, stepchildren you haven't adopted, or charities. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in South Carolina](learn.html#how-to-make-a-will-in-south-carolina) for South Carolina's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in South Carolina?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in South Carolina?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More South Carolina guides

- [How to make a will in South Carolina](learn.html#how-to-make-a-will-in-south-carolina)
- [How to make a living trust in South Carolina](learn.html#how-to-make-a-living-trust-in-south-carolina)
- [How to avoid probate in South Carolina](learn.html#how-to-avoid-probate-in-south-carolina)

## Sources

- [S.C. Code Title 62, Chapter 2](https://www.scstatehouse.gov/code/t62c002.php): sections 62-2-102 and 62-2-103 (who inherits)

=== what-happens-if-you-die-without-a-will-in-oklahoma
title: What happens if you die without a will in Oklahoma
category: No-will guides
date: 2026-12-14
summary: Who inherits in Oklahoma when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-oklahoma
alt: Tovakin guide to what happens without a will in Oklahoma
cta: Start your Oklahoma will free | will.html
---
If you die without a will in Oklahoma, 84 O.S. 213 decides who inherits. Oklahoma looks at whether property was acquired by you and your spouse's joint effort during the marriage, which can change your spouse's share.

## Who inherits in Oklahoma without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children, parents or siblings | Your spouse inherits everything. |
| Spouse and parents or siblings, no children | Your spouse gets all property acquired by joint effort during the marriage, plus one-third of everything else. The rest goes to your parents, or if none, your brothers and sisters. |
| Spouse and children who are all also your spouse's | Your spouse gets half. Your children get half. |
| Spouse and a child from another relationship | Your spouse gets half of the jointly acquired property, plus an equal child's share of everything else. Your children share the rest. |
| Children, no spouse | Your children and their descendants inherit everything. |
| No spouse or children | Your parents, then your brothers and sisters, then grandparents' families, then nearest relatives, then the state. |

These rules come from [Oklahoma Statutes Title 84](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Oklahoma law doesn't provide for an unmarried partner, friends, stepchildren you haven't adopted, or charities. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Oklahoma](learn.html#how-to-make-a-will-in-oklahoma) for Oklahoma's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Oklahoma?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Oklahoma?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Oklahoma guides

- [How to make a will in Oklahoma](learn.html#how-to-make-a-will-in-oklahoma)
- [How to make a living trust in Oklahoma](learn.html#how-to-make-a-living-trust-in-oklahoma)
- [How to avoid probate in Oklahoma](learn.html#how-to-avoid-probate-in-oklahoma)

## Sources

- [Oklahoma Statutes Title 84](https://oklegislature.gov/OK_Statutes/CompleteTitles/os84.pdf): section 213 (who inherits without a will)

=== what-happens-if-you-die-without-a-will-in-oregon
title: What happens if you die without a will in Oregon
category: No-will guides
date: 2026-12-14
summary: Who inherits in Oregon when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-oregon
alt: Tovakin guide to what happens without a will in Oregon
cta: Start your Oregon will free | will.html
---
If you die without a will in Oregon, ORS chapter 112 decides who inherits. Your spouse inherits everything unless you have a child who is not also your spouse's.

## Who inherits in Oregon without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse inherits everything, even if your parents are alive. |
| Spouse and children who are all also your spouse's | Your spouse inherits everything. |
| Spouse and a child from another relationship | Your spouse gets half. Your children and their descendants get half. |
| Children, no spouse | Your children and their descendants inherit everything. |
| No spouse or children | Your parents, then your brothers and sisters and their descendants, then your grandparents and their descendants. |

These rules come from [ORS chapter 112](https://www.oregonlegislature.gov/bills_laws/ors/ors112.html). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Oregon law doesn't provide for an unmarried partner, friends, stepchildren you haven't adopted, or charities. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Oregon](learn.html#how-to-make-a-will-in-oregon) for Oregon's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Oregon?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Oregon?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Oregon guides

- [How to make a will in Oregon](learn.html#how-to-make-a-will-in-oregon)
- [How to make a living trust in Oregon](learn.html#how-to-make-a-living-trust-in-oregon)
- [How to avoid probate in Oregon](learn.html#how-to-avoid-probate-in-oregon)

## Sources

- [ORS chapter 112](https://www.oregonlegislature.gov/bills_laws/ors/ors112.html): sections 112.025, 112.035 and 112.045 (who inherits)

=== what-happens-if-you-die-without-a-will-in-utah
title: What happens if you die without a will in Utah
category: No-will guides
date: 2026-12-14
summary: Who inherits in Utah when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-utah
alt: Tovakin guide to what happens without a will in Utah
cta: Start your Utah will free | will.html
---
If you die without a will in Utah, the Utah Uniform Probate Code decides who inherits. Your spouse inherits everything unless you have a child who is not also your spouse's, in which case your spouse gets $75,000 plus half of the rest.

## Who inherits in Utah without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse inherits everything, even if your parents are alive. |
| Spouse and children who are all also your spouse's | Your spouse inherits everything. |
| Spouse and a child from another relationship | Your spouse gets the first $75,000 plus half of the rest. Your children share the other half. |
| Children, no spouse | Your children and their descendants inherit everything. |
| No spouse or children | Your parents, then your brothers and sisters and their descendants, then grandparents' families, then a deceased spouse's descendants. |

These rules come from [Utah Code 75-2-102](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S102.html). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Utah law doesn't provide for an unmarried partner, friends or charities. A deceased spouse's descendants inherit only if none of your own relatives in the order above survive.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Utah](learn.html#how-to-make-a-will-in-utah) for Utah's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Utah?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Utah?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Utah guides

- [How to make a will in Utah](learn.html#how-to-make-a-will-in-utah)
- [How to make a living trust in Utah](learn.html#how-to-make-a-living-trust-in-utah)
- [How to avoid probate in Utah](learn.html#how-to-avoid-probate-in-utah)

## Sources

- [Utah Code 75-2-102](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S102.html): the spouse's share
- [Utah Code 75-2-103](https://le.utah.gov/xcode/Title75/Chapter2/75-2-S103.html): other heirs

=== what-happens-if-you-die-without-a-will-in-nevada
title: What happens if you die without a will in Nevada
category: No-will guides
date: 2026-12-14
summary: Who inherits in Nevada when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-nevada
alt: Tovakin guide to what happens without a will in Nevada
cta: Start your Nevada will free | will.html
---
If you die without a will in Nevada, your community property and your separate property pass differently. Your spouse gets your half of community property, but may share your separate property with your children, parents or siblings.

## Who inherits in Nevada without a will

| Your family when you die | Who inherits |
|---|---|
| Community property | Your spouse keeps their own half and inherits your half. |
| Separate property, spouse and one child | Your spouse gets half. Your child or that child's descendants get half. |
| Separate property, spouse and two or more children | Your spouse gets one-third. Your children share two-thirds. |
| Separate property, spouse and parents, no children | Your spouse gets half. Your parents share the other half. |
| Separate property, spouse and siblings, no children or parents | Your spouse gets half. Your brothers and sisters share the other half. |
| No spouse | Your children, then your parents, then your brothers and sisters, then more distant relatives. |

**Community property matters.** Nevada is a [community property state](learn.html#community-property-states). Without a will, your half of community property goes to your surviving spouse.

These rules come from [NRS 123.250](https://www.leg.state.nv.us/NRS/NRS-123.html#NRS123Sec250). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Nevada law doesn't provide for an unmarried partner, friends, stepchildren you haven't adopted, or charities. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Nevada](learn.html#how-to-make-a-will-in-nevada) for Nevada's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Nevada?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Nevada?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Nevada guides

- [How to make a will in Nevada](learn.html#how-to-make-a-will-in-nevada)
- [How to make a living trust in Nevada](learn.html#how-to-make-a-living-trust-in-nevada)
- [How to avoid probate in Nevada](learn.html#how-to-avoid-probate-in-nevada)

## Sources

- [NRS 123.250](https://www.leg.state.nv.us/NRS/NRS-123.html#NRS123Sec250): community property at death
- [NRS 134.040 and 134.050](https://www.leg.state.nv.us/NRS/NRS-134.html#NRS134Sec040): separate property

=== what-happens-if-you-die-without-a-will-in-iowa
title: What happens if you die without a will in Iowa
category: No-will guides
date: 2026-12-14
summary: Who inherits in Iowa when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-iowa
alt: Tovakin guide to what happens without a will in Iowa
cta: Start your Iowa will free | will.html
---
If you die without a will in Iowa, the Iowa Probate Code decides who inherits. Your spouse inherits essentially everything unless you have a child who is not also your spouse's.

## Who inherits in Iowa without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse inherits your real estate held during the marriage and your personal property left after debts. |
| Spouse and children who are all also your spouse's | Your spouse inherits the same way, essentially everything. |
| Spouse and a child from another relationship | Your spouse gets half of your real estate, exempt household property and half of your other personal property, topped up to at least $50,000. Your children share the rest. |
| No spouse | Your children, then parents, then your parents' other descendants, then grandparents' families, then great-grandparents' families. |
| No relatives | The descendants of a spouse who died while married to you, then the state. |

These rules come from [Iowa Code 633.211](https://www.legis.iowa.gov/docs/code/633.211.pdf). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Iowa law doesn't provide for an unmarried partner, friends or charities. A deceased spouse's descendants inherit only if none of your own relatives in the order above survive.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Iowa](learn.html#how-to-make-a-will-in-iowa) for Iowa's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Iowa?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Iowa?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Iowa guides

- [How to make a will in Iowa](learn.html#how-to-make-a-will-in-iowa)
- [How to make a living trust in Iowa](learn.html#how-to-make-a-living-trust-in-iowa)
- [How to avoid probate in Iowa](learn.html#how-to-avoid-probate-in-iowa)

## Sources

- [Iowa Code 633.211](https://www.legis.iowa.gov/docs/code/633.211.pdf): spouse's share when all children are shared
- [Iowa Code 633.212](https://www.legis.iowa.gov/docs/code/633.212.pdf): spouse's share with other children
- [Iowa Code 633.219](https://www.legis.iowa.gov/docs/code/633.219.pdf): other heirs

=== what-happens-if-you-die-without-a-will-in-alaska
title: What happens if you die without a will in Alaska
category: No-will guides
date: 2026-12-14
summary: Who inherits in Alaska when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-alaska
alt: Tovakin guide to what happens without a will in Alaska
cta: Start your Alaska will free | will.html
---
If you die without a will in Alaska, Alaska Statutes 13.12.102 and 13.12.103 decide who inherits. Your spouse inherits everything in many families, but shares with your parents or children in others, starting with a set dollar amount.

## Who inherits in Alaska without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children or parents | Your spouse inherits everything. |
| Spouse and children who are all also your spouse's, and your spouse has no other children | Your spouse inherits everything. |
| Spouse and parents, no children | Your spouse gets the first $200,000 plus three-quarters of the rest. Your parents get the remaining quarter. |
| Spouse has children from another relationship | Your spouse gets the first $150,000 plus half of the rest. Your children share the other half. |
| You have a child from another relationship | Your spouse gets the first $100,000 plus half of the rest. Your children share the other half. |
| No spouse | Your children and their descendants, then your parents, then your brothers and sisters and their descendants, then your grandparents' families. |

**Alaska Native corporation stock has its own rule.** Settlement common stock passes all to your spouse if you have no descendants, and half to your spouse if you do (AS 13.12.102(b)).

These rules come from [AS 13.12.102](https://www.akleg.gov/basis/statutes.asp#13.12.102). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Alaska law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Alaska](learn.html#how-to-make-a-will-in-alaska) for Alaska's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Alaska?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Alaska?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Alaska guides

- [How to make a will in Alaska](learn.html#how-to-make-a-will-in-alaska)
- [How to make a living trust in Alaska](learn.html#how-to-make-a-living-trust-in-alaska)
- [How to avoid probate in Alaska](learn.html#how-to-avoid-probate-in-alaska)

## Sources

- [AS 13.12.102](https://www.akleg.gov/basis/statutes.asp#13.12.102): the spouse's share
- [AS 13.12.103](https://www.akleg.gov/basis/statutes.asp#13.12.103): other heirs

=== what-happens-if-you-die-without-a-will-in-arkansas
title: What happens if you die without a will in Arkansas
category: No-will guides
date: 2026-12-14
summary: Who inherits in Arkansas when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-arkansas
alt: Tovakin guide to what happens without a will in Arkansas
cta: Start your Arkansas will free | will.html
---
If you die without a will in Arkansas, Arkansas Code 28-9-214 decides who inherits. Arkansas is unusual: your children inherit ahead of your spouse, and a spouse married to you for less than three years gets only half even when there are no children.

## Who inherits in Arkansas without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse and children | Your children and their descendants inherit your estate. Your spouse keeps dower or curtesy rights: the use of one-third of your land for life and one-third of your personal property. |
| Spouse, no children, married three years or more | Your spouse inherits everything. |
| Spouse, no children, married less than three years | Your spouse gets half. The other half goes to your parents, or if none, to your other relatives next in line. |
| Children, no spouse | Your children and their descendants inherit everything. |
| No spouse or children | Your parents, then your brothers and sisters and their descendants, then your grandparents, aunts and uncles, half on each side. |

**Dower and curtesy.** Arkansas still gives a surviving spouse dower (for a widow) or curtesy (for a widower) rights, which can add to the shares above ([Arkansas Code 28-11-301](https://codes.findlaw.com/ar/title-28-wills-estates-and-fiduciary-relationships/ar-code-sect-28-11-301/)).

These rules come from [Arkansas Code 28-9-214](https://codes.findlaw.com/ar/title-28-wills-estates-and-fiduciary-relationships/ar-code-sect-28-9-214/). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Arkansas law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Arkansas](learn.html#how-to-make-a-will-in-arkansas) for Arkansas's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Arkansas?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Arkansas?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Arkansas guides

- [How to make a will in Arkansas](learn.html#how-to-make-a-will-in-arkansas)
- [How to make a living trust in Arkansas](learn.html#how-to-make-a-living-trust-in-arkansas)
- [How to avoid probate in Arkansas](learn.html#how-to-avoid-probate-in-arkansas)

## Sources

- [Arkansas Code 28-9-214](https://codes.findlaw.com/ar/title-28-wills-estates-and-fiduciary-relationships/ar-code-sect-28-9-214/): who inherits without a will
- [Arkansas Code 28-11-301](https://codes.findlaw.com/ar/title-28-wills-estates-and-fiduciary-relationships/ar-code-sect-28-11-301/): dower and curtesy

=== what-happens-if-you-die-without-a-will-in-delaware
title: What happens if you die without a will in Delaware
category: No-will guides
date: 2026-12-14
summary: Who inherits in Delaware when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-delaware
alt: Tovakin guide to what happens without a will in Delaware
cta: Start your Delaware will free | will.html
---
If you die without a will in Delaware, Title 12, Chapter 5 of the Delaware Code decides who inherits. Delaware treats your personal property and your real estate differently: your spouse may get only a life estate in your real estate, with your children or parents owning it after your spouse dies.

## Who inherits in Delaware without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children or parents | Your spouse inherits everything. |
| Spouse and parents, no children | Your spouse gets the first $50,000 of your personal property, half of the rest of it, and a life estate in your real estate. Your parents get the rest. |
| Spouse and children who are all also your spouse's | Your spouse gets the first $50,000 of your personal property, half of the rest of it, and a life estate in your real estate. Your children get the rest. |
| Spouse and a child from another relationship | Your spouse gets half of your personal property and a life estate in your real estate. Your children get the rest. |
| Children, no spouse | Your children and their descendants inherit everything. |
| No spouse or children | Your parents, then your brothers and sisters and their descendants, then your next of kin. |

**What a life estate means.** Your spouse can live in or use the real estate for the rest of their life, but can't leave it to anyone. When your spouse dies, it passes to your other heirs.

These rules come from [Delaware Code Title 12, Chapter 5](https://delcode.delaware.gov/title12/c005/index.html). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Delaware law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Delaware](learn.html#how-to-make-a-will-in-delaware) for Delaware's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Delaware?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Delaware?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Delaware guides

- [How to make a will in Delaware](learn.html#how-to-make-a-will-in-delaware)
- [How to make a living trust in Delaware](learn.html#how-to-make-a-living-trust-in-delaware)
- [How to avoid probate in Delaware](learn.html#how-to-avoid-probate-in-delaware)

## Sources

- [Delaware Code Title 12, Chapter 5](https://delcode.delaware.gov/title12/c005/index.html): sections 502 and 503 (who inherits)

=== what-happens-if-you-die-without-a-will-in-district-of-columbia
title: What happens if you die without a will in Washington, DC
category: No-will guides
date: 2026-12-14
summary: Who inherits in Washington, DC when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-district-of-columbia
alt: Tovakin guide to what happens without a will in Washington, DC
cta: Start your Washington, DC will free | will.html
---
If you die without a will in Washington, DC, D.C. Code 19-302 decides how much your spouse or domestic partner inherits. Unlike many states, DC gives your spouse a fraction of your estate, not everything, whenever you have children or a parent.

## Who inherits in Washington, DC without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse or partner, no children or parents | Your spouse or domestic partner inherits everything. |
| Spouse and children who are all also your spouse's, and your spouse has no other children | Your spouse gets two-thirds. Your children share one-third. |
| Spouse and parents, no children | Your spouse gets three-quarters. Your parents get a quarter. |
| Spouse has children from another relationship | Your spouse gets half. Your children share the other half. |
| You have a child from another relationship | Your spouse gets half. Your children share the other half. |
| No spouse or partner | Your children and their descendants, then your parents, then your brothers and sisters and their descendants, then your grandparents' families. |

**Domestic partners count.** A registered domestic partner gets the same share as a spouse.

These rules come from [D.C. Code 19-302](https://code.dccouncil.gov/us/dc/council/code/sections/19-302). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Washington, DC law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Washington, DC](learn.html#how-to-make-a-will-in-district-of-columbia) for Washington, DC's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Washington, DC?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Washington, DC?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Washington, DC guides

- [How to make a will in Washington, DC](learn.html#how-to-make-a-will-in-district-of-columbia)
- [How to make a living trust in Washington, DC](learn.html#how-to-make-a-living-trust-in-district-of-columbia)
- [How to avoid probate in Washington, DC](learn.html#how-to-avoid-probate-in-district-of-columbia)

## Sources

- [D.C. Code 19-302](https://code.dccouncil.gov/us/dc/council/code/sections/19-302): the spouse's or domestic partner's share

=== what-happens-if-you-die-without-a-will-in-hawaii
title: What happens if you die without a will in Hawaii
category: No-will guides
date: 2026-12-14
summary: Who inherits in Hawaii when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-hawaii
alt: Tovakin guide to what happens without a will in Hawaii
cta: Start your Hawaii will free | will.html
---
If you die without a will in Hawaii, Hawaii Revised Statutes 560:2-102 and 560:2-103 decide who inherits. Your spouse inherits everything in many families, but shares with your parents or children in others, starting with a set dollar amount.

## Who inherits in Hawaii without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children or parents | Your spouse inherits everything. |
| Spouse and children who are all also your spouse's, and your spouse has no other children | Your spouse inherits everything. |
| Spouse and parents, no children | Your spouse gets the first $400,000 plus three-quarters of the rest. Your parents get the remaining quarter. |
| Spouse has children from another relationship | Your spouse gets the first $330,000 plus half of the rest. Your children share the other half. |
| You have a child from another relationship | Your spouse gets the first $220,000 plus half of the rest. Your children share the other half. |
| No spouse | Your children and their descendants, then your parents, then your brothers and sisters and their descendants, then your grandparents' families. |

These rules come from [HRS 560:2-102](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0102.htm). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Hawaii law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Hawaii](learn.html#how-to-make-a-will-in-hawaii) for Hawaii's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Hawaii?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Hawaii?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Hawaii guides

- [How to make a will in Hawaii](learn.html#how-to-make-a-will-in-hawaii)
- [How to make a living trust in Hawaii](learn.html#how-to-make-a-living-trust-in-hawaii)
- [How to avoid probate in Hawaii](learn.html#how-to-avoid-probate-in-hawaii)

## Sources

- [HRS 560:2-102](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0102.htm): the spouse's share
- [HRS 560:2-103](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0002-0103.htm): other heirs

=== what-happens-if-you-die-without-a-will-in-idaho
title: What happens if you die without a will in Idaho
category: No-will guides
date: 2026-12-14
summary: Who inherits in Idaho when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-idaho
alt: Tovakin guide to what happens without a will in Idaho
cta: Start your Idaho will free | will.html
---
If you die without a will in Idaho, Idaho Code 15-2-102 and 15-2-103 decide who inherits. Your spouse gets your half of the community property, but shares your separate property with your children or parents.

## Who inherits in Idaho without a will

| Your family when you die | Who inherits |
|---|---|
| Community property | Your spouse keeps their own half and inherits your half, whoever else survives. |
| Separate property, spouse and no children or parents | Your spouse inherits all of it. |
| Separate property, spouse and children | Your spouse gets half. Your children and their descendants get half. |
| Separate property, spouse and parents, no children | Your spouse gets half. Your parents get half. |
| No spouse | Your children and their descendants, then your parents, then your brothers and sisters and their descendants, then your grandparents' families. |

**Community property matters.** Idaho is a [community property state](learn.html#community-property-states). Property earned during marriage is usually community property; property owned before marriage or received as a gift or inheritance is usually separate.

These rules come from [Idaho Code 15-2-102](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-102/). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Idaho law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Idaho](learn.html#how-to-make-a-will-in-idaho) for Idaho's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Idaho?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Idaho?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Idaho guides

- [How to make a will in Idaho](learn.html#how-to-make-a-will-in-idaho)
- [How to make a living trust in Idaho](learn.html#how-to-make-a-living-trust-in-idaho)
- [How to avoid probate in Idaho](learn.html#how-to-avoid-probate-in-idaho)

## Sources

- [Idaho Code 15-2-102](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-102/): the spouse's share
- [Idaho Code 15-2-103](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH2/SECT15-2-103/): other heirs

=== what-happens-if-you-die-without-a-will-in-kansas
title: What happens if you die without a will in Kansas
category: No-will guides
date: 2026-12-14
summary: Who inherits in Kansas when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-kansas
alt: Tovakin guide to what happens without a will in Kansas
cta: Start your Kansas will free | will.html
---
If you die without a will in Kansas, Chapter 59 of the Kansas Statutes decides who inherits. The rule for a spouse is simple: everything if you have no children, and half if you do.

## Who inherits in Kansas without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse inherits everything, even if your parents are alive. |
| Spouse and children | Your spouse gets half. Your children and the descendants of a deceased child get half. |
| Children, no spouse | Your children and their descendants inherit everything. |
| No spouse or children | Your parents, then more distant relatives through your parents. |

These rules come from [K.S.A. 59-504](https://www.ksrevisor.gov/statutes/chapters/ch59/059_005_0004.html). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Kansas law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Kansas](learn.html#how-to-make-a-will-in-kansas) for Kansas's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Kansas?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Kansas?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Kansas guides

- [How to make a will in Kansas](learn.html#how-to-make-a-will-in-kansas)
- [How to make a living trust in Kansas](learn.html#how-to-make-a-living-trust-in-kansas)
- [How to avoid probate in Kansas](learn.html#how-to-avoid-probate-in-kansas)

## Sources

- [K.S.A. 59-504](https://www.ksrevisor.gov/statutes/chapters/ch59/059_005_0004.html): the spouse's share
- [K.S.A. 59-506](https://www.ksrevisor.gov/statutes/chapters/ch59/059_005_0006.html): the children's share

=== what-happens-if-you-die-without-a-will-in-maine
title: What happens if you die without a will in Maine
category: No-will guides
date: 2026-12-14
summary: Who inherits in Maine when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-maine
alt: Tovakin guide to what happens without a will in Maine
cta: Start your Maine will free | will.html
---
If you die without a will in Maine, the Maine Probate Code decides who inherits. Your spouse inherits everything in many families, but shares with your parents or children in others.

## Who inherits in Maine without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children or parents | Your spouse inherits everything. |
| Spouse and children who are all also your spouse's, and your spouse has no other children | Your spouse inherits everything. |
| Spouse and parents, no children | Your spouse gets the first $300,000 plus three-quarters of the rest. Your parents get the remaining quarter. |
| Spouse has children from another relationship | Your spouse gets the first $100,000 plus half of the rest. Your children share the other half. |
| You have a child from another relationship | Your spouse gets half. Your children share the other half. |
| No spouse | Your children and their descendants, then your parents, then your brothers and sisters and their descendants, then your grandparents' families. |

These rules come from [18-C M.R.S. 2-102](https://legislature.maine.gov/statutes/18-C/title18-Csec2-102.html). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Maine law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Maine](learn.html#how-to-make-a-will-in-maine) for Maine's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Maine?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Maine?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Maine guides

- [How to make a will in Maine](learn.html#how-to-make-a-will-in-maine)
- [How to make a living trust in Maine](learn.html#how-to-make-a-living-trust-in-maine)
- [How to avoid probate in Maine](learn.html#how-to-avoid-probate-in-maine)

## Sources

- [18-C M.R.S. 2-102](https://legislature.maine.gov/statutes/18-C/title18-Csec2-102.html): the spouse's share
- [18-C M.R.S. 2-103](https://legislature.maine.gov/statutes/18-C/title18-Csec2-103.html): other heirs

=== what-happens-if-you-die-without-a-will-in-montana
title: What happens if you die without a will in Montana
category: No-will guides
date: 2026-12-14
summary: Who inherits in Montana when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-montana
alt: Tovakin guide to what happens without a will in Montana
cta: Start your Montana will free | will.html
---
If you die without a will in Montana, Montana Code 72-2-112 and 72-2-113 decide who inherits. Your spouse inherits everything in many families, but shares with your parents or children in others, starting with a set dollar amount.

## Who inherits in Montana without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children or parents | Your spouse inherits everything. |
| Spouse and children who are all also your spouse's, and your spouse has no other children | Your spouse inherits everything. |
| Spouse and parents, no children | Your spouse gets the first $300,000 plus three-quarters of the rest. Your parents get the remaining quarter. |
| Spouse has children from another relationship | Your spouse gets the first $225,000 plus half of the rest. Your children share the other half. |
| You have a child from another relationship | Your spouse gets the first $150,000 plus half of the rest. Your children share the other half. |
| No spouse | Your children and their descendants, then your parents, then your brothers and sisters and their descendants, then your grandparents' families. |

These rules come from [MCA 72-2-112](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0010/section_0120/0720-0020-0010-0120.html). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Montana law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Montana](learn.html#how-to-make-a-will-in-montana) for Montana's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Montana?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Montana?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Montana guides

- [How to make a will in Montana](learn.html#how-to-make-a-will-in-montana)
- [How to make a living trust in Montana](learn.html#how-to-make-a-living-trust-in-montana)
- [How to avoid probate in Montana](learn.html#how-to-avoid-probate-in-montana)

## Sources

- [MCA 72-2-112](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0010/section_0120/0720-0020-0010-0120.html): the spouse's share
- [MCA 72-2-113](https://mca.legmt.gov/bills/mca/title_0720/chapter_0020/part_0010/section_0130/0720-0020-0010-0130.html): other heirs

=== what-happens-if-you-die-without-a-will-in-nebraska
title: What happens if you die without a will in Nebraska
category: No-will guides
date: 2026-12-14
summary: Who inherits in Nebraska when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-nebraska
alt: Tovakin guide to what happens without a will in Nebraska
cta: Start your Nebraska will free | will.html
---
If you die without a will in Nebraska, Nebraska Revised Statutes 30-2302 and 30-2303 decide who inherits. Your spouse gets everything only if you leave no children and no parents; otherwise your spouse starts with $150,000.

## Who inherits in Nebraska without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children or parents | Your spouse inherits everything. |
| Spouse and parents, no children | Your spouse gets the first $150,000 plus half of the rest. Your parents get the other half. |
| Spouse and children who are all also your spouse's | Your spouse gets the first $150,000 plus half of the rest. Your children share the other half. |
| Spouse and a child from another relationship | Your spouse gets half. Your children share the other half. |
| No spouse | Your children and their descendants, then your parents, then your brothers and sisters and their descendants, then your grandparents' families. |

These rules come from [Neb. Rev. Stat. 30-2302](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2302). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Nebraska law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Nebraska](learn.html#how-to-make-a-will-in-nebraska) for Nebraska's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Nebraska?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Nebraska?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Nebraska guides

- [How to make a will in Nebraska](learn.html#how-to-make-a-will-in-nebraska)
- [How to make a living trust in Nebraska](learn.html#how-to-make-a-living-trust-in-nebraska)
- [How to avoid probate in Nebraska](learn.html#how-to-avoid-probate-in-nebraska)

## Sources

- [Neb. Rev. Stat. 30-2302](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2302): the spouse's share
- [Neb. Rev. Stat. 30-2303](https://nebraskalegislature.gov/laws/statutes.php?statute=30-2303): other heirs

=== what-happens-if-you-die-without-a-will-in-new-mexico
title: What happens if you die without a will in New Mexico
category: No-will guides
date: 2026-12-14
summary: Who inherits in New Mexico when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-new-mexico
alt: Tovakin guide to what happens without a will in New Mexico
cta: Start your New Mexico will free | will.html
---
If you die without a will in New Mexico, NMSA 45-2-102 and 45-2-103 decide who inherits. Your spouse gets your half of the community property, but if you have children, your spouse gets only a quarter of your separate property.

## Who inherits in New Mexico without a will

| Your family when you die | Who inherits |
|---|---|
| Community property | Your spouse keeps their own half and inherits your half, whoever else survives. |
| Separate property, spouse and no children | Your spouse inherits all of it, even if your parents are alive. |
| Separate property, spouse and children | Your spouse gets a quarter. Your children and their descendants get three-quarters. |
| No spouse | Your children and their descendants, then your parents, then your brothers and sisters and their descendants, then your grandparents' families. |

**Community property matters.** New Mexico is a [community property state](learn.html#community-property-states). Property earned during marriage is usually community property; property owned before marriage or received as a gift or inheritance is usually separate.

These rules come from [NMSA 45-2-102](https://codes.findlaw.com/nm/chapter-45-uniform-probate-code/nm-st-sect-45-2-102/). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, New Mexico law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in New Mexico](learn.html#how-to-make-a-will-in-new-mexico) for New Mexico's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in New Mexico?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in New Mexico?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More New Mexico guides

- [How to make a will in New Mexico](learn.html#how-to-make-a-will-in-new-mexico)
- [How to make a living trust in New Mexico](learn.html#how-to-make-a-living-trust-in-new-mexico)
- [How to avoid probate in New Mexico](learn.html#how-to-avoid-probate-in-new-mexico)

## Sources

- [NMSA 45-2-102](https://codes.findlaw.com/nm/chapter-45-uniform-probate-code/nm-st-sect-45-2-102/): the spouse's share
- [NMSA 45-2-103](https://codes.findlaw.com/nm/chapter-45-uniform-probate-code/nm-st-sect-45-2-103/): other heirs

=== what-happens-if-you-die-without-a-will-in-north-dakota
title: What happens if you die without a will in North Dakota
category: No-will guides
date: 2026-12-14
summary: Who inherits in North Dakota when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-north-dakota
alt: Tovakin guide to what happens without a will in North Dakota
cta: Start your North Dakota will free | will.html
---
If you die without a will in North Dakota, the North Dakota Century Code decides who inherits. Your spouse inherits everything in many families, but shares with your parents or children in others, starting with a set dollar amount.

## Who inherits in North Dakota without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children or parents | Your spouse inherits everything. |
| Spouse and children who are all also your spouse's, and your spouse has no other children | Your spouse inherits everything. |
| Spouse and parents, no children | Your spouse gets the first $300,000 plus three-quarters of the rest. Your parents get the remaining quarter. |
| Spouse has children from another relationship | Your spouse gets the first $225,000 plus half of the rest. Your children share the other half. |
| You have a child from another relationship | Your spouse gets the first $150,000 plus half of the rest. Your children share the other half. |
| No spouse | Your children and their descendants, then your parents, then your brothers and sisters and their descendants, then your grandparents' families, then the descendants of a spouse who died before you. |

These rules come from [N.D.C.C. chapter 30.1-04](https://www.ndlegis.gov/cencode/t30-1c04.pdf). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, North Dakota law doesn't provide for an unmarried partner, friends or charities. Stepchildren you haven't adopted inherit only if none of your own relatives in the order above survive.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in North Dakota](learn.html#how-to-make-a-will-in-north-dakota) for North Dakota's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in North Dakota?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in North Dakota?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More North Dakota guides

- [How to make a will in North Dakota](learn.html#how-to-make-a-will-in-north-dakota)
- [How to make a living trust in North Dakota](learn.html#how-to-make-a-living-trust-in-north-dakota)
- [How to avoid probate in North Dakota](learn.html#how-to-avoid-probate-in-north-dakota)

## Sources

- [N.D.C.C. chapter 30.1-04](https://www.ndlegis.gov/cencode/t30-1c04.pdf): sections 30.1-04-02 and 30.1-04-03 (who inherits)

=== what-happens-if-you-die-without-a-will-in-south-dakota
title: What happens if you die without a will in South Dakota
category: No-will guides
date: 2026-12-14
summary: Who inherits in South Dakota when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-south-dakota
alt: Tovakin guide to what happens without a will in South Dakota
cta: Start your South Dakota will free | will.html
---
If you die without a will in South Dakota, South Dakota Codified Laws 29A-2-102 and 29A-2-103 decide who inherits. Your spouse inherits everything unless you have a child who is not also your spouse's, and inherits ahead of your parents.

## Who inherits in South Dakota without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse inherits everything, even if your parents are alive. |
| Spouse and children who are all also your spouse's | Your spouse inherits everything. |
| Spouse and a child from another relationship | Your spouse gets the first $100,000 plus half of the rest. Your children share the other half. |
| No spouse | Your children and their descendants, then your parents, then your brothers and sisters and their descendants, then your grandparents' families. |

These rules come from [SDCL 29A-2-102](https://sdlegislature.gov/Statutes/29A-2-102). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, South Dakota law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in South Dakota](learn.html#how-to-make-a-will-in-south-dakota) for South Dakota's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in South Dakota?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in South Dakota?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More South Dakota guides

- [How to make a will in South Dakota](learn.html#how-to-make-a-will-in-south-dakota)
- [How to make a living trust in South Dakota](learn.html#how-to-make-a-living-trust-in-south-dakota)
- [How to avoid probate in South Dakota](learn.html#how-to-avoid-probate-in-south-dakota)

## Sources

- [SDCL 29A-2-102](https://sdlegislature.gov/Statutes/29A-2-102): the spouse's share
- [SDCL 29A-2-103](https://sdlegislature.gov/Statutes/29A-2-103): other heirs

=== what-happens-if-you-die-without-a-will-in-vermont
title: What happens if you die without a will in Vermont
category: No-will guides
date: 2026-12-14
summary: Who inherits in Vermont when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-vermont
alt: Tovakin guide to what happens without a will in Vermont
cta: Start your Vermont will free | will.html
---
If you die without a will in Vermont, Title 14 of the Vermont Statutes decides who inherits. Your spouse inherits everything unless you have a child who is not also your spouse's, and inherits ahead of your parents.

## Who inherits in Vermont without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse inherits everything, even if your parents are alive. |
| Spouse and children who are all also your spouse's | Your spouse inherits everything. |
| Spouse and a child from another relationship | Your spouse gets half. Your children share the other half. |
| No spouse | Your children and their descendants, then your parents, then your brothers and sisters and their descendants, then your grandparents' families. |

**Debts and expenses come first.** Your spouse's share is figured after debts, funeral costs, allowances and the costs of settling the estate are paid.

These rules come from [14 V.S.A. 311](https://legislature.vermont.gov/statutes/section/14/042/00311). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Vermont law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Vermont](learn.html#how-to-make-a-will-in-vermont) for Vermont's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Vermont?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Vermont?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Vermont guides

- [How to make a will in Vermont](learn.html#how-to-make-a-will-in-vermont)
- [How to make a living trust in Vermont](learn.html#how-to-make-a-living-trust-in-vermont)
- [How to avoid probate in Vermont](learn.html#how-to-avoid-probate-in-vermont)

## Sources

- [14 V.S.A. 311](https://legislature.vermont.gov/statutes/section/14/042/00311): the spouse's share
- [14 V.S.A. 314](https://legislature.vermont.gov/statutes/section/14/042/00314): other heirs

=== what-happens-if-you-die-without-a-will-in-west-virginia
title: What happens if you die without a will in West Virginia
category: No-will guides
date: 2026-12-14
summary: Who inherits in West Virginia when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-west-virginia
alt: Tovakin guide to what happens without a will in West Virginia
cta: Start your West Virginia will free | will.html
---
If you die without a will in West Virginia, West Virginia Code 42-1-3 decides how much your spouse inherits. Your spouse inherits everything unless one of you has a child from another relationship.

## Who inherits in West Virginia without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse inherits everything, even if your parents are alive. |
| Spouse and children who are all also your spouse's, and your spouse has no other children | Your spouse inherits everything. |
| Spouse has children from another relationship | Your spouse gets three-fifths. Your children share two-fifths. |
| You have a child from another relationship | Your spouse gets half. Your children share the other half. |
| No spouse | Your children and their descendants, then your parents, then your brothers and sisters and their descendants, then your grandparents' families. |

These rules come from [W. Va. Code 42-1-3](https://code.wvlegislature.gov/42-1-3/). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, West Virginia law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in West Virginia](learn.html#how-to-make-a-will-in-west-virginia) for West Virginia's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in West Virginia?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in West Virginia?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More West Virginia guides

- [How to make a will in West Virginia](learn.html#how-to-make-a-will-in-west-virginia)
- [How to make a living trust in West Virginia](learn.html#how-to-make-a-living-trust-in-west-virginia)
- [How to avoid probate in West Virginia](learn.html#how-to-avoid-probate-in-west-virginia)

## Sources

- [W. Va. Code 42-1-3](https://code.wvlegislature.gov/42-1-3/): the spouse's share
- [W. Va. Code 42-1-3a](https://code.wvlegislature.gov/42-1-3a/): other heirs

=== what-happens-if-you-die-without-a-will-in-wyoming
title: What happens if you die without a will in Wyoming
category: No-will guides
date: 2026-12-14
summary: Who inherits in Wyoming when there is no will, in plain English: your spouse, children, parents and other relatives, and what a will changes.
image: learn-nowill-wyoming
alt: Tovakin guide to what happens without a will in Wyoming
cta: Start your Wyoming will free | will.html
---
If you die without a will in Wyoming, Wyoming Statute 2-4-101 decides who inherits. The rule for a spouse is simple: everything if you have no children, and half if you do.

## Who inherits in Wyoming without a will

| Your family when you die | Who inherits |
|---|---|
| Spouse, no children | Your spouse inherits everything, even if your parents are alive. |
| Spouse and children | Your spouse gets half. Your children and the descendants of a deceased child get half. |
| Children, no spouse | Your children and their descendants inherit everything. |
| No spouse or children | Your parents, brothers and sisters share equally, with a deceased sibling's descendants taking that sibling's share. Then your grandparents, aunts and uncles and their descendants. |

These rules come from [Wyoming Statutes Title 2](https://wyoleg.gov/statutes/compress/title02.pdf). They cover your probate property only, and they apply after debts, taxes and expenses are paid.

## What these rules don't cover

Some property passes outside the will rules entirely:

- **Joint accounts and property** held with right of survivorship go to the surviving owner.
- **Accounts with a named beneficiary**, such as life insurance, retirement accounts and payable-on-death bank accounts, go to that beneficiary.
- **Property in a living trust** goes as the trust says.

## Who is left out

Without a will, Wyoming law doesn't provide for an unmarried partner, friends or charities, and stepchildren you haven't adopted aren't treated as your children. Only relatives in the order above inherit, and if none survive, your property can go to the state.

## Who handles your estate

A court appoints an administrator, usually a close relative, to collect your property, pay debts and distribute what is left. If you have minor children, a court also decides who raises them and who manages their inheritance. A will lets you choose all of these people yourself.

## What a will changes

- You decide who inherits, and how much.
- You can leave property to a partner, friend, stepchild or charity.
- You name your executor and a guardian for minor children.
- You can hold a child's inheritance until a set age.

Read [how to make a will in Wyoming](learn.html#how-to-make-a-will-in-wyoming) for Wyoming's signing rules.

## Frequently asked questions

**Does my spouse automatically get everything in Wyoming?** Not always. See the table above for when your spouse shares with your children, parents or other relatives.

**Do unmarried partners inherit without a will in Wyoming?** No. An unmarried partner inherits only if you leave them property in a will or another document.

**Who raises my children if I die without a will?** A court decides. A will lets you name a guardian.

## More Wyoming guides

- [How to make a will in Wyoming](learn.html#how-to-make-a-will-in-wyoming)
- [How to make a living trust in Wyoming](learn.html#how-to-make-a-living-trust-in-wyoming)
- [How to avoid probate in Wyoming](learn.html#how-to-avoid-probate-in-wyoming)

## Sources

- [Wyoming Statutes Title 2](https://wyoleg.gov/statutes/compress/title02.pdf): section 2-4-101 (who inherits without a will)

=== how-to-avoid-probate-in-texas
title: How to avoid probate in Texas
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Texas: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-texas
alt: Tovakin guide to avoiding probate in Texas
cta: Start your Texas living trust | trust.html
---
Texas probate is simpler than in many states, but it still means court filings, fees and waiting. You can keep most or all of your property out of it with a few documents you sign now.

## Texas probate at a glance

| Way to avoid probate | Works for | Texas |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Texas

**Small estate affidavit.** If the estate is worth $75,000 or less, not counting the homestead and exempt property, your heirs can use a small estate affidavit approved by the court instead of full probate. They must wait 30 days after the death, and it works only when there is no will being probated ([Estates Code 205.001](https://statutes.capitol.texas.gov/docviewer/?docName=ES.ES.205.htm)).

**Muniment of title.** If you leave a will and have no unpaid debts other than debts secured by real estate, a Texas court can admit the will as a muniment of title, which transfers your property without appointing an executor ([Estates Code 257.001](https://statutes.capitol.texas.gov/docviewer/?docName=ES.ES.257.htm)).

## Transfer on death deeds

Texas allows a transfer on death deed. You sign it, have it acknowledged before a notary, and record it with the county clerk before you die. You keep full control and can sell or revoke it any time ([Estates Code chapter 114](https://statutes.capitol.texas.gov/docviewer/?docName=ES.ES.114.htm)).

**Community property survivorship agreements.** Married couples can agree in writing that community property passes to the survivor without probate ([Estates Code chapter 112](https://statutes.capitol.texas.gov/docviewer/?docName=ES.ES.112.htm)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Texas online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Texas. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Texas](learn.html#how-to-make-a-living-trust-in-texas) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Texas?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Texas?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Texas?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Texas guides

- [How to make a will in Texas](learn.html#how-to-make-a-will-in-texas)
- [How to make a living trust in Texas](learn.html#how-to-make-a-living-trust-in-texas)
- [What happens if you die without a will in Texas](learn.html#what-happens-if-you-die-without-a-will-in-texas)

## Sources

- [Texas Estates Code chapter 205](https://statutes.capitol.texas.gov/docviewer/?docName=ES.ES.205.htm): small estate affidavit
- [Texas Estates Code chapter 114](https://statutes.capitol.texas.gov/docviewer/?docName=ES.ES.114.htm): transfer on death deeds
- [Texas Estates Code chapter 257](https://statutes.capitol.texas.gov/docviewer/?docName=ES.ES.257.htm): muniment of title
- [Texas Estates Code chapter 112](https://statutes.capitol.texas.gov/docviewer/?docName=ES.ES.112.htm): community property survivorship agreements

=== how-to-avoid-probate-in-new-york
title: How to avoid probate in New York
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in New York: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-new-york
alt: Tovakin guide to avoiding probate in New York
cta: Start your New York living trust | trust.html
---
Probate in New York goes through Surrogate's Court and can take many months. You can keep much of your property out of it, including your home, with documents you sign now.

## New York probate at a glance

| Way to avoid probate | Works for | New York |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in New York

**Small estate (voluntary administration).** If your personal property is worth $50,000 or less, not counting certain property set aside for your family, a relative can use New York's simpler small estate procedure in Surrogate's Court. It does not cover real estate ([SCPA 1301](https://www.nysenate.gov/legislation/laws/SCP/1301)).

## Transfer on death deeds

New York now allows a transfer on death deed. It must be signed in front of two witnesses, acknowledged before a notary, and recorded with the county clerk before you die. You can revoke it only by recording a revocation ([Real Property Law 424](https://www.nysenate.gov/legislation/laws/RPP/424)).

**Need help with a deed?** For a transfer on death deed in New York, ask a local real estate attorney, since deed rules vary by state and sometimes by county. To move your home into a living trust instead, [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in New York. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in New York](learn.html#how-to-make-a-living-trust-in-new-york) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in New York?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in New York?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in New York?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More New York guides

- [How to make a will in New York](learn.html#how-to-make-a-will-in-new-york)
- [How to make a living trust in New York](learn.html#how-to-make-a-living-trust-in-new-york)
- [What happens if you die without a will in New York](learn.html#what-happens-if-you-die-without-a-will-in-new-york)

## Sources

- [SCPA 1301](https://www.nysenate.gov/legislation/laws/SCP/1301): small estates
- [Real Property Law 424](https://www.nysenate.gov/legislation/laws/RPP/424): transfer on death deeds

=== how-to-avoid-probate-in-michigan
title: How to avoid probate in Michigan
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Michigan: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-michigan
alt: Tovakin guide to avoiding probate in Michigan
cta: Start your Michigan living trust | trust.html
---
Michigan probate can take months and costs money. You can keep most of your property out of it with beneficiary designations, joint ownership and a living trust.

## Michigan probate at a glance

| Way to avoid probate | Works for | Michigan |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | No |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Michigan

**Small estate affidavit.** If the estate has no real estate and is worth no more than $50,000 after liens, an amount Michigan adjusts each year for inflation, an heir can collect property with an affidavit 28 days after the death ([MCL 700.3983](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-3983); [MCL 700.1210](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-1210)).

## Transfer on death deeds

Michigan has no transfer on death deed law. Many Michigan owners instead use an enhanced life estate deed, often called a lady bird deed, which passes the home at death without probate. Because it is not set out in a statute, have it prepared carefully ([MSU Extension: lady bird deeds](https://www.canr.msu.edu/news/overview-of-lady-bird-deeds-in-michigan)). A living trust is the other common way to keep a Michigan home out of probate.

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares lady bird deeds for Michigan online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Michigan. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Michigan](learn.html#how-to-make-a-living-trust-in-michigan) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a living trust or joint ownership with right of survivorship.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Michigan?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Michigan?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Michigan?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Michigan guides

- [How to make a will in Michigan](learn.html#how-to-make-a-will-in-michigan)
- [How to make a living trust in Michigan](learn.html#how-to-make-a-living-trust-in-michigan)
- [What happens if you die without a will in Michigan](learn.html#what-happens-if-you-die-without-a-will-in-michigan)

## Sources

- [MCL 700.3983](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-3983): small estate affidavit
- [MCL 700.1210](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-700-1210): inflation adjustment
- [MSU Extension](https://www.canr.msu.edu/news/overview-of-lady-bird-deeds-in-michigan): lady bird deeds

=== how-to-avoid-probate-in-virginia
title: How to avoid probate in Virginia
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Virginia: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-virginia
alt: Tovakin guide to avoiding probate in Virginia
cta: Start your Virginia living trust | trust.html
---
Virginia probate starts with qualifying an executor before the circuit court clerk, and the estate pays a probate tax and clerk's fees. Much of your property can skip that process entirely.

## Virginia probate at a glance

| Way to avoid probate | Works for | Virginia |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Virginia

**Small asset affidavit.** If your personal probate estate is worth $75,000 or less, your successor can collect it with an affidavit 60 days after the death ([Code of Virginia 64.2-601](https://law.lis.virginia.gov/vacode/title64.2/chapter6/section64.2-601/)).

## Transfer on death deeds

Virginia allows a transfer on death deed under the Real Property Transfer on Death Act. It must be recorded before you die, and you can revoke it ([Code of Virginia 64.2-621](https://law.lis.virginia.gov/vacode/title64.2/chapter6/section64.2-621/)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Virginia online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Virginia. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Virginia](learn.html#how-to-make-a-living-trust-in-virginia) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Virginia?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Virginia?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Virginia?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Virginia guides

- [How to make a will in Virginia](learn.html#how-to-make-a-will-in-virginia)
- [How to make a living trust in Virginia](learn.html#how-to-make-a-living-trust-in-virginia)
- [What happens if you die without a will in Virginia](learn.html#what-happens-if-you-die-without-a-will-in-virginia)

## Sources

- [Code of Virginia 64.2-601](https://law.lis.virginia.gov/vacode/title64.2/chapter6/section64.2-601/): small asset affidavit
- [Code of Virginia 64.2-621](https://law.lis.virginia.gov/vacode/title64.2/chapter6/section64.2-621/): transfer on death deeds

=== how-to-avoid-probate-in-washington
title: How to avoid probate in Washington
place: Washington
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Washington: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-washington
alt: Tovakin guide to avoiding probate in Washington
cta: Start your Washington living trust | trust.html
---
Washington probate is usually simpler than in many states, especially with a nonintervention will, but it still involves court filings. Many families avoid it altogether.

## Washington probate at a glance

| Way to avoid probate | Works for | Washington |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Washington

**Small estate affidavit.** If the probate estate is worth $100,000 or less after liens, not counting the surviving spouse's or domestic partner's share of community property, a successor can collect personal property with an affidavit. They must wait 40 days after the death and give other successors 10 days' notice ([RCW 11.62.010](https://app.leg.wa.gov/rcw/default.aspx?cite=11.62.010)).

## Transfer on death deeds

Washington allows a transfer on death deed. It must be recorded before you die, and you can change or revoke it ([RCW 64.80](https://app.leg.wa.gov/rcw/default.aspx?cite=64.80)).

**Community property agreements.** Married couples and registered domestic partners can sign an agreement that passes community property to the survivor without probate. See [Washington community property agreements](learn.html#washington-community-property-agreements).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Washington online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Washington. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Washington](learn.html#how-to-make-a-living-trust-in-washington) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Washington?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Washington?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Washington?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Washington guides

- [How to make a will in Washington](learn.html#how-to-make-a-will-in-washington)
- [How to make a living trust in Washington](learn.html#how-to-make-a-living-trust-in-washington)
- [What happens if you die without a will in Washington](learn.html#what-happens-if-you-die-without-a-will-in-washington)

## Sources

- [RCW 11.62.010](https://app.leg.wa.gov/rcw/default.aspx?cite=11.62.010): small estate affidavit
- [RCW 64.80](https://app.leg.wa.gov/rcw/default.aspx?cite=64.80): transfer on death deeds

=== how-to-avoid-probate-in-tennessee
title: How to avoid probate in Tennessee
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Tennessee: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-tennessee
alt: Tovakin guide to avoiding probate in Tennessee
cta: Start your Tennessee living trust | trust.html
---
Tennessee probate goes through the county's probate or chancery court. Beneficiary designations, joint ownership and a living trust can keep most of your property out of it.

## Tennessee probate at a glance

| Way to avoid probate | Works for | Tennessee |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | No |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Tennessee

**Small estate affidavit.** If your probate property is worth $50,000 or less, an heir can use a small estate affidavit. It covers personal property only, not real estate ([Tennessee Code 30-4-102](https://law.justia.com/codes/tennessee/title-30/chapter-4/section-30-4-102/)).

## Transfer on death deeds

Tennessee does not have a transfer on death deed for real estate. To keep a Tennessee home out of probate, people usually use a living trust or joint ownership with right of survivorship.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Tennessee. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Tennessee](learn.html#how-to-make-a-living-trust-in-tennessee) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a living trust or joint ownership with right of survivorship.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Tennessee?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Tennessee?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Tennessee?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Tennessee guides

- [How to make a will in Tennessee](learn.html#how-to-make-a-will-in-tennessee)
- [How to make a living trust in Tennessee](learn.html#how-to-make-a-living-trust-in-tennessee)
- [What happens if you die without a will in Tennessee](learn.html#what-happens-if-you-die-without-a-will-in-tennessee)

## Sources

- [Tennessee Code 30-4-102](https://law.justia.com/codes/tennessee/title-30/chapter-4/section-30-4-102/): small estates

=== how-to-avoid-probate-in-massachusetts
title: How to avoid probate in Massachusetts
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Massachusetts: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-massachusetts
alt: Tovakin guide to avoiding probate in Massachusetts
cta: Start your Massachusetts living trust | trust.html
---
Massachusetts probate goes through the Probate and Family Court. With a little planning, much of your property can pass without it.

## Massachusetts probate at a glance

| Way to avoid probate | Works for | Massachusetts |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | No |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Massachusetts

**Voluntary administration.** If you own no real estate and your personal property is worth $25,000 or less (the estate may also include a car), a family member can use voluntary administration 30 days after the death ([M.G.L. c. 190B, s. 3-1201](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section3-1201)).

## Transfer on death deeds

Massachusetts does not have a transfer on death deed. A living trust is the usual way to keep a Massachusetts home out of probate; joint ownership with right of survivorship is another.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Massachusetts. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Massachusetts](learn.html#how-to-make-a-living-trust-in-massachusetts) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a living trust or joint ownership with right of survivorship.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Massachusetts?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Massachusetts?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Massachusetts?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Massachusetts guides

- [How to make a will in Massachusetts](learn.html#how-to-make-a-will-in-massachusetts)
- [How to make a living trust in Massachusetts](learn.html#how-to-make-a-living-trust-in-massachusetts)
- [What happens if you die without a will in Massachusetts](learn.html#what-happens-if-you-die-without-a-will-in-massachusetts)

## Sources

- [M.G.L. c. 190B, s. 3-1201](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleII/Chapter190B/Section3-1201): voluntary administration

=== how-to-avoid-probate-in-indiana
title: How to avoid probate in Indiana
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Indiana: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-indiana
alt: Tovakin guide to avoiding probate in Indiana
cta: Start your Indiana living trust | trust.html
---
Indiana probate can take a year or more. Indiana makes it easy to avoid with transfer on death designations for almost any kind of property.

## Indiana probate at a glance

| Way to avoid probate | Works for | Indiana |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Indiana

**Small estate affidavit.** For deaths after June 30, 2022, if the probate estate is worth $100,000 or less after liens and funeral costs, heirs can collect it with an affidavit 45 days after the death ([Indiana Code 29-1-8-1](https://law.justia.com/codes/indiana/title-29/article-1/chapter-8/section-29-1-8-1/)).

## Transfer on death deeds

Indiana allows transfer on death deeds and transfer on death designations for other property under its Transfer on Death Property Act. A deed must be recorded before you die ([Indiana Code 32-17-14](https://law.justia.com/codes/indiana/title-32/article-17/chapter-14/)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Indiana online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Indiana. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Indiana](learn.html#how-to-make-a-living-trust-in-indiana) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Indiana?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Indiana?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Indiana?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Indiana guides

- [How to make a will in Indiana](learn.html#how-to-make-a-will-in-indiana)
- [How to make a living trust in Indiana](learn.html#how-to-make-a-living-trust-in-indiana)
- [What happens if you die without a will in Indiana](learn.html#what-happens-if-you-die-without-a-will-in-indiana)

## Sources

- [Indiana Code 29-1-8-1](https://law.justia.com/codes/indiana/title-29/article-1/chapter-8/section-29-1-8-1/): small estate affidavit
- [Indiana Code 32-17-14](https://law.justia.com/codes/indiana/title-32/article-17/chapter-14/): Transfer on Death Property Act

=== how-to-avoid-probate-in-maryland
title: How to avoid probate in Maryland
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Maryland: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-maryland
alt: Tovakin guide to avoiding probate in Maryland
cta: Start your Maryland living trust | trust.html
---
Maryland probate goes through the Register of Wills and the Orphans' Court. A new Maryland law makes it easier to keep your home out of it.

## Maryland probate at a glance

| Way to avoid probate | Works for | Maryland |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Maryland

**Small estate administration.** If the property subject to administration is worth $50,000 or less, or $100,000 or less when your spouse is the only heir or beneficiary, your estate can use Maryland's simpler small estate procedure with the Register of Wills ([Est. & Trusts 5-601](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=5-601&enactments=false)).

## Transfer on death deeds

Starting October 1, 2026, Maryland allows a transfer on death deed. It must be recorded in the county land records before you die ([Chapter 751 of 2026, HB 738](https://mgaleg.maryland.gov/mgawebsite/legislation/details/hb0738?ys=2026RS)).

**Need help with a deed?** For a transfer on death deed in Maryland, ask a local real estate attorney, since deed rules vary by state and sometimes by county. To move your home into a living trust instead, [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Maryland. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Maryland](learn.html#how-to-make-a-living-trust-in-maryland) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Maryland?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Maryland?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Maryland?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Maryland guides

- [How to make a will in Maryland](learn.html#how-to-make-a-will-in-maryland)
- [How to make a living trust in Maryland](learn.html#how-to-make-a-living-trust-in-maryland)
- [What happens if you die without a will in Maryland](learn.html#what-happens-if-you-die-without-a-will-in-maryland)

## Sources

- [Est. & Trusts 5-601](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=get&section=5-601&enactments=false): small estates
- [Chapter 751 of 2026 (HB 738)](https://mgaleg.maryland.gov/mgawebsite/legislation/details/hb0738?ys=2026RS): transfer on death deeds

=== how-to-avoid-probate-in-wisconsin
title: How to avoid probate in Wisconsin
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Wisconsin: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-wisconsin
alt: Tovakin guide to avoiding probate in Wisconsin
cta: Start your Wisconsin living trust | trust.html
---
Wisconsin probate can be formal or informal, but both take time. You can keep most property out of it with documents you sign now.

## Wisconsin probate at a glance

| Way to avoid probate | Works for | Wisconsin |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Wisconsin

**Transfer by affidavit.** If the property you owned alone in Wisconsin is worth $50,000 or less, an heir can collect it with a transfer by affidavit instead of probate ([Wis. Stat. 867.03](https://docs.legis.wisconsin.gov/document/statutes/867.03)).

## Transfer on death deeds

Wisconsin allows a transfer on death deed. It must be recorded before you die ([Wis. Stat. 705.15](https://docs.legis.wisconsin.gov/document/statutes/705.15)).

**Survivorship marital property.** Married couples can hold property as survivorship marital property, which passes to the surviving spouse without probate.

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Wisconsin online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Wisconsin. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Wisconsin](learn.html#how-to-make-a-living-trust-in-wisconsin) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Wisconsin?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Wisconsin?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Wisconsin?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Wisconsin guides

- [How to make a will in Wisconsin](learn.html#how-to-make-a-will-in-wisconsin)
- [How to make a living trust in Wisconsin](learn.html#how-to-make-a-living-trust-in-wisconsin)
- [What happens if you die without a will in Wisconsin](learn.html#what-happens-if-you-die-without-a-will-in-wisconsin)

## Sources

- [Wis. Stat. 867.03](https://docs.legis.wisconsin.gov/document/statutes/867.03): transfer by affidavit
- [Wis. Stat. 705.15](https://docs.legis.wisconsin.gov/document/statutes/705.15): transfer on death deeds

=== how-to-avoid-probate-in-south-carolina
title: How to avoid probate in South Carolina
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in South Carolina: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-south-carolina
alt: Tovakin guide to avoiding probate in South Carolina
cta: Start your South Carolina living trust | trust.html
---
South Carolina probate goes through the county probate court. Beneficiary designations, joint ownership and a living trust can keep most of your property out of it.

## South Carolina probate at a glance

| Way to avoid probate | Works for | South Carolina |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | No |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in South Carolina

**Small estate affidavit.** If the probate estate is worth $45,000 or less after liens, a successor can collect property with an affidavit 30 days after the death. The limit rose from $25,000 in 2025 ([S.C. Code 62-3-1201](https://www.scstatehouse.gov/code/t62c003.php)).

## Transfer on death deeds

South Carolina does not have a transfer on death deed for real estate. A living trust or joint ownership with right of survivorship are the usual ways to keep a South Carolina home out of probate.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in South Carolina. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in South Carolina](learn.html#how-to-make-a-living-trust-in-south-carolina) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a living trust or joint ownership with right of survivorship.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in South Carolina?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in South Carolina?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in South Carolina?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More South Carolina guides

- [How to make a will in South Carolina](learn.html#how-to-make-a-will-in-south-carolina)
- [How to make a living trust in South Carolina](learn.html#how-to-make-a-living-trust-in-south-carolina)
- [What happens if you die without a will in South Carolina](learn.html#what-happens-if-you-die-without-a-will-in-south-carolina)

## Sources

- [S.C. Code Title 62, Chapter 3](https://www.scstatehouse.gov/code/t62c003.php): section 62-3-1201 (small estates)

=== how-to-avoid-probate-in-oklahoma
title: How to avoid probate in Oklahoma
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Oklahoma: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-oklahoma
alt: Tovakin guide to avoiding probate in Oklahoma
cta: Start your Oklahoma living trust | trust.html
---
Oklahoma probate goes through the district court and can take months. Oklahoma lets you avoid it for real estate with a transfer on death deed.

## Oklahoma probate at a glance

| Way to avoid probate | Works for | Oklahoma |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Oklahoma

**Small estate affidavit.** If the Oklahoma estate is worth $50,000 or less after liens, an heir can collect property with an affidavit 10 days after the death ([58 O.S. 393](https://law.justia.com/codes/oklahoma/title-58/section-58-393/)).

## Transfer on death deeds

Oklahoma allows a transfer on death deed. It must be recorded with the county clerk before you die ([58 O.S. 1252](https://law.justia.com/codes/oklahoma/title-58/section-58-1252/)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Oklahoma online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Oklahoma. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Oklahoma](learn.html#how-to-make-a-living-trust-in-oklahoma) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Oklahoma?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Oklahoma?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Oklahoma?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Oklahoma guides

- [How to make a will in Oklahoma](learn.html#how-to-make-a-will-in-oklahoma)
- [How to make a living trust in Oklahoma](learn.html#how-to-make-a-living-trust-in-oklahoma)
- [What happens if you die without a will in Oklahoma](learn.html#what-happens-if-you-die-without-a-will-in-oklahoma)

## Sources

- [58 O.S. 393](https://law.justia.com/codes/oklahoma/title-58/section-58-393/): small estate affidavit
- [58 O.S. 1252](https://law.justia.com/codes/oklahoma/title-58/section-58-1252/): transfer on death deeds

=== how-to-avoid-probate-in-oregon
title: How to avoid probate in Oregon
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Oregon: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-oregon
alt: Tovakin guide to avoiding probate in Oregon
cta: Start your Oregon living trust | trust.html
---
Oregon probate goes through the circuit court and usually takes at least several months. Oregon's small estate rules and transfer on death deeds help many families skip it.

## Oregon probate at a glance

| Way to avoid probate | Works for | Oregon |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Oregon

**Small estate affidavit.** If your personal property is worth $75,000 or less and your real estate is worth $200,000 or less, a successor can file a small estate affidavit 30 days after the death. Unlike many states, Oregon's affidavit can include real estate ([ORS 114.510 and 114.515](https://www.oregonlegislature.gov/bills_laws/ors/ors114.html)).

## Transfer on death deeds

Oregon allows a transfer on death deed. It must be recorded before you die ([ORS 93.948](https://www.oregonlegislature.gov/bills_laws/ors/ors093.html)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Oregon online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Oregon. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Oregon](learn.html#how-to-make-a-living-trust-in-oregon) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Oregon?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Oregon?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Oregon?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Oregon guides

- [How to make a will in Oregon](learn.html#how-to-make-a-will-in-oregon)
- [How to make a living trust in Oregon](learn.html#how-to-make-a-living-trust-in-oregon)
- [What happens if you die without a will in Oregon](learn.html#what-happens-if-you-die-without-a-will-in-oregon)

## Sources

- [ORS chapter 114](https://www.oregonlegislature.gov/bills_laws/ors/ors114.html): small estates
- [ORS chapter 93](https://www.oregonlegislature.gov/bills_laws/ors/ors093.html): transfer on death deeds

=== how-to-avoid-probate-in-utah
title: How to avoid probate in Utah
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Utah: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-utah
alt: Tovakin guide to avoiding probate in Utah
cta: Start your Utah living trust | trust.html
---
Utah probate is often informal, but it still means court filings and waiting. Utah gives you several ways to skip it.

## Utah probate at a glance

| Way to avoid probate | Works for | Utah |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Utah

**Small estate affidavit.** If the estate is worth $100,000 or less after liens, a successor can collect property with an affidavit 30 days after the death. It cannot transfer real estate ([Utah Code 75-3-1201](https://le.utah.gov/xcode/Title75/Chapter3/C75-3-S1201_2025050720250507.html)).

## Transfer on death deeds

Utah allows a transfer on death deed under its Uniform Real Property Transfer on Death Act. It must be recorded before you die ([Utah Code 75-6-401 and following](https://le.utah.gov/xcode/Title75/Chapter6/C75-6-P4_2019051420190514.pdf)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Utah online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Utah. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Utah](learn.html#how-to-make-a-living-trust-in-utah) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Utah?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Utah?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Utah?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Utah guides

- [How to make a will in Utah](learn.html#how-to-make-a-will-in-utah)
- [How to make a living trust in Utah](learn.html#how-to-make-a-living-trust-in-utah)
- [What happens if you die without a will in Utah](learn.html#what-happens-if-you-die-without-a-will-in-utah)

## Sources

- [Utah Code 75-3-1201](https://le.utah.gov/xcode/Title75/Chapter3/C75-3-S1201_2025050720250507.html): small estate affidavit
- [Utah Code Title 75, Chapter 6, Part 4](https://le.utah.gov/xcode/Title75/Chapter6/C75-6-P4_2019051420190514.pdf): transfer on death deeds

=== how-to-avoid-probate-in-nevada
title: How to avoid probate in Nevada
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Nevada: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-nevada
alt: Tovakin guide to avoiding probate in Nevada
cta: Start your Nevada living trust | trust.html
---
Nevada probate goes through the district court. Nevada's deed upon death and generous spousal small estate rule help many families avoid it.

## Nevada probate at a glance

| Way to avoid probate | Works for | Nevada |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Nevada

**Small estate affidavit.** If you leave no Nevada real estate and your Nevada property is worth $25,000 or less, an heir can collect it with an affidavit 40 days after the death. The limit is $150,000 when the person claiming is your surviving spouse ([NRS 146.080](https://www.leg.state.nv.us/NRS/NRS-146.html#NRS146Sec080)).

## Transfer on death deeds

Nevada allows a deed upon death, its version of a transfer on death deed. It must be recorded before you die ([NRS 111.655 to 111.699](https://www.leg.state.nv.us/NRS/NRS-111.html#NRS111Sec655)).

**Community property with right of survivorship.** Married couples can hold community property with right of survivorship, which passes to the surviving spouse without probate.

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Nevada online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Nevada. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Nevada](learn.html#how-to-make-a-living-trust-in-nevada) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Nevada?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Nevada?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Nevada?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Nevada guides

- [How to make a will in Nevada](learn.html#how-to-make-a-will-in-nevada)
- [How to make a living trust in Nevada](learn.html#how-to-make-a-living-trust-in-nevada)
- [What happens if you die without a will in Nevada](learn.html#what-happens-if-you-die-without-a-will-in-nevada)

## Sources

- [NRS 146.080](https://www.leg.state.nv.us/NRS/NRS-146.html#NRS146Sec080): small estate affidavit
- [NRS 111.655 to 111.699](https://www.leg.state.nv.us/NRS/NRS-111.html#NRS111Sec655): deeds upon death

=== how-to-avoid-probate-in-iowa
title: How to avoid probate in Iowa
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Iowa: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-iowa
alt: Tovakin guide to avoiding probate in Iowa
cta: Start your Iowa living trust | trust.html
---
Iowa probate goes through the district court and can take a year or more. Beneficiary designations, joint ownership and a living trust keep most property out of it.

## Iowa probate at a glance

| Way to avoid probate | Works for | Iowa |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | No |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Iowa

**Small estate affidavit.** If there is no real estate and your personal property is worth $50,000 or less, an heir can collect it with an affidavit 40 days after the death ([Iowa Code 633.356](https://www.legis.iowa.gov/docs/code/633.356.pdf)).

## Transfer on death deeds

Iowa does not have a transfer on death deed for real estate. A living trust or joint ownership with right of survivorship are the usual ways to keep an Iowa home out of probate.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Iowa. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Iowa](learn.html#how-to-make-a-living-trust-in-iowa) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a living trust or joint ownership with right of survivorship.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Iowa?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Iowa?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Iowa?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Iowa guides

- [How to make a will in Iowa](learn.html#how-to-make-a-will-in-iowa)
- [How to make a living trust in Iowa](learn.html#how-to-make-a-living-trust-in-iowa)
- [What happens if you die without a will in Iowa](learn.html#what-happens-if-you-die-without-a-will-in-iowa)

## Sources

- [Iowa Code 633.356](https://www.legis.iowa.gov/docs/code/633.356.pdf): small estate affidavit

=== how-to-avoid-probate-in-alaska
title: How to avoid probate in Alaska
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Alaska: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-alaska
alt: Tovakin guide to avoiding probate in Alaska
cta: Start your Alaska living trust | trust.html
---
Alaska probate goes through the superior court. Alaska's transfer on death deed and its generous rules for vehicles make it easier to avoid.

## Alaska probate at a glance

| Way to avoid probate | Works for | Alaska |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Alaska

**Small estate affidavit.** If you leave no real estate, your other personal property is worth $50,000 or less and your vehicles are worth $100,000 or less after liens, an heir can collect it with an affidavit 30 days after the death. Real estate that passed by a transfer on death deed or tenancy by the entirety doesn't count against this ([Alaska Court System: collecting property without a court case](https://courts.alaska.gov/shc/probate/affidavit.htm); [AS 13.16.680](https://www.akleg.gov/basis/statutes.asp#13.16.680)).

## Transfer on death deeds

Alaska allows a transfer on death deed under its Uniform Real Property Transfer on Death Act. It must be recorded before you die ([AS 13.48](https://www.akleg.gov/basis/statutes.asp#13.48.010)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Alaska online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Alaska. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Alaska](learn.html#how-to-make-a-living-trust-in-alaska) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Alaska?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Alaska?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Alaska?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Alaska guides

- [How to make a will in Alaska](learn.html#how-to-make-a-will-in-alaska)
- [How to make a living trust in Alaska](learn.html#how-to-make-a-living-trust-in-alaska)
- [What happens if you die without a will in Alaska](learn.html#what-happens-if-you-die-without-a-will-in-alaska)

## Sources

- [AS 13.16.680](https://www.akleg.gov/basis/statutes.asp#13.16.680): small estate affidavit
- [Alaska Court System](https://courts.alaska.gov/shc/probate/affidavit.htm): small estate limits
- [AS 13.48](https://www.akleg.gov/basis/statutes.asp#13.48.010): transfer on death deeds

=== how-to-avoid-probate-in-arkansas
title: How to avoid probate in Arkansas
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Arkansas: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-arkansas
alt: Tovakin guide to avoiding probate in Arkansas
cta: Start your Arkansas living trust | trust.html
---
Arkansas probate goes through the circuit court and can take many months. A beneficiary deed and the small estate procedure keep many Arkansas families out of it.

## Arkansas probate at a glance

| Way to avoid probate | Works for | Arkansas |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Arkansas

**Small estate affidavit.** If your property is worth $100,000 or less after liens, not counting the homestead and family allowances, an heir can collect it with an affidavit filed with the court 45 days after the death. If the estate includes real estate, the heir must also publish a notice to creditors ([Arkansas Code 28-41-101](https://law.justia.com/codes/arkansas/title-28/subtitle-4/chapter-41/section-28-41-101)).

## Transfer on death deeds

Arkansas allows a beneficiary deed, its version of a transfer on death deed. It must be recorded before you die ([Arkansas Code 18-12-608](https://law.justia.com/codes/arkansas/title-18/subtitle-2/chapter-12/subchapter-6/section-18-12-608/)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Arkansas online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Arkansas. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Arkansas](learn.html#how-to-make-a-living-trust-in-arkansas) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Arkansas?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Arkansas?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Arkansas?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Arkansas guides

- [How to make a will in Arkansas](learn.html#how-to-make-a-will-in-arkansas)
- [How to make a living trust in Arkansas](learn.html#how-to-make-a-living-trust-in-arkansas)
- [What happens if you die without a will in Arkansas](learn.html#what-happens-if-you-die-without-a-will-in-arkansas)

## Sources

- [Arkansas Code 28-41-101](https://law.justia.com/codes/arkansas/title-28/subtitle-4/chapter-41/section-28-41-101): small estates
- [Arkansas Code 18-12-608](https://law.justia.com/codes/arkansas/title-18/subtitle-2/chapter-12/subchapter-6/section-18-12-608/): beneficiary deeds

=== how-to-avoid-probate-in-delaware
title: How to avoid probate in Delaware
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Delaware: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-delaware
alt: Tovakin guide to avoiding probate in Delaware
cta: Start your Delaware living trust | trust.html
---
Delaware probate goes through the Register of Wills. A new Delaware law lets you pass your home outside of it.

## Delaware probate at a glance

| Way to avoid probate | Works for | Delaware |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Delaware

**Small estate affidavit.** If you owned no Delaware real estate in your own name and your personal estate is worth $50,000 or less, a relative can use a small estate affidavit 30 days after the death ([12 Del. C. 2306](https://delcode.delaware.gov/title12/c023/sc01/index.html)).

## Transfer on death deeds

Delaware allows a transfer on death deed for deaths on or after December 4, 2025. It must be signed before a notary and two witnesses, at least one of whom is not a beneficiary, and recorded with the county recorder of deeds before you die ([25 Del. C. 201 to 221](https://delcode.delaware.gov/title25/c002/index.html)).

**Need help with a deed?** For a transfer on death deed in Delaware, ask a local real estate attorney, since deed rules vary by state and sometimes by county. To move your home into a living trust instead, [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Delaware. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Delaware](learn.html#how-to-make-a-living-trust-in-delaware) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Delaware?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Delaware?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Delaware?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Delaware guides

- [How to make a will in Delaware](learn.html#how-to-make-a-will-in-delaware)
- [How to make a living trust in Delaware](learn.html#how-to-make-a-living-trust-in-delaware)
- [What happens if you die without a will in Delaware](learn.html#what-happens-if-you-die-without-a-will-in-delaware)

## Sources

- [12 Del. C. 2306](https://delcode.delaware.gov/title12/c023/sc01/index.html): small estates
- [25 Del. C. chapter 2](https://delcode.delaware.gov/title25/c002/index.html): transfer on death deeds

=== how-to-avoid-probate-in-district-of-columbia
title: How to avoid probate in Washington, DC
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Washington, DC: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-district-of-columbia
alt: Tovakin guide to avoiding probate in Washington, DC
cta: Start your Washington, DC living trust | trust.html
---
DC probate goes through the Probate Division of the Superior Court. Beneficiary designations, a transfer on death deed and a living trust can keep most of your property out of it.

## Washington, DC probate at a glance

| Way to avoid probate | Works for | Washington, DC |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Washington, DC

**Small estate proceeding.** If your DC property subject to administration is worth $40,000 or less, your estate can use DC's simpler small estate proceeding in the Probate Division ([D.C. Code 20-351](https://code.dccouncil.gov/us/dc/council/code/sections/20-351)).

## Transfer on death deeds

DC allows a transfer on death deed. It must be recorded before you die ([D.C. Code 19-604.01 and following](https://code.dccouncil.gov/us/dc/council/code/sections/19-604.01)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for DC online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Washington, DC. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Washington, DC](learn.html#how-to-make-a-living-trust-in-district-of-columbia) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Washington, DC?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Washington, DC?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Washington, DC?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Washington, DC guides

- [How to make a will in Washington, DC](learn.html#how-to-make-a-will-in-district-of-columbia)
- [How to make a living trust in Washington, DC](learn.html#how-to-make-a-living-trust-in-district-of-columbia)
- [What happens if you die without a will in Washington, DC](learn.html#what-happens-if-you-die-without-a-will-in-district-of-columbia)

## Sources

- [D.C. Code 20-351](https://code.dccouncil.gov/us/dc/council/code/sections/20-351): small estates
- [D.C. Code 19-604.01](https://code.dccouncil.gov/us/dc/council/code/sections/19-604.01): transfer on death deeds

=== how-to-avoid-probate-in-hawaii
title: How to avoid probate in Hawaii
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Hawaii: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-hawaii
alt: Tovakin guide to avoiding probate in Hawaii
cta: Start your Hawaii living trust | trust.html
---
Hawaii probate goes through the circuit court and can take a year or more. Hawaii's transfer on death deed and small estate rules help many families skip it.

## Hawaii probate at a glance

| Way to avoid probate | Works for | Hawaii |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Hawaii

**Small estate affidavit.** If your estate in Hawaii is worth $100,000 or less, an heir can collect personal property with an affidavit. Vehicles registered in your name can be transferred this way no matter their value ([HRS 560:3-1201](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0003-1201.htm)).

## Transfer on death deeds

Hawaii allows a transfer on death deed. It must be recorded before you die ([HRS chapter 527](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0527/HRS_0527-.htm)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Hawaii online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Hawaii. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Hawaii](learn.html#how-to-make-a-living-trust-in-hawaii) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Hawaii?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Hawaii?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Hawaii?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Hawaii guides

- [How to make a will in Hawaii](learn.html#how-to-make-a-will-in-hawaii)
- [How to make a living trust in Hawaii](learn.html#how-to-make-a-living-trust-in-hawaii)
- [What happens if you die without a will in Hawaii](learn.html#what-happens-if-you-die-without-a-will-in-hawaii)

## Sources

- [HRS 560:3-1201](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0560/HRS_0560-0003-1201.htm): small estate affidavit
- [HRS chapter 527](https://data.capitol.hawaii.gov/hrscurrent/Vol12_Ch0501-0588/HRS0527/HRS_0527-.htm): transfer on death deeds

=== how-to-avoid-probate-in-idaho
title: How to avoid probate in Idaho
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Idaho: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-idaho
alt: Tovakin guide to avoiding probate in Idaho
cta: Start your Idaho living trust | trust.html
---
Idaho probate is often informal, but it still involves court filings and waiting. Because Idaho has no transfer on death deed, a living trust matters more for Idaho homeowners.

## Idaho probate at a glance

| Way to avoid probate | Works for | Idaho |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | No |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Idaho

**Small estate affidavit.** If your probate estate is worth $100,000 or less after liens, an heir can collect personal property with an affidavit 30 days after the death ([Idaho Code 15-3-1201](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH3/SECT15-3-1201/)).

## Transfer on death deeds

Idaho does not have a transfer on death deed for real estate. A living trust is the usual way to keep an Idaho home out of probate. Married couples can also hold community property with right of survivorship.

**Community property matters.** Idaho is a [community property state](learn.html#community-property-states).

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Idaho. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Idaho](learn.html#how-to-make-a-living-trust-in-idaho) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a living trust or joint ownership with right of survivorship.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Idaho?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Idaho?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Idaho?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Idaho guides

- [How to make a will in Idaho](learn.html#how-to-make-a-will-in-idaho)
- [How to make a living trust in Idaho](learn.html#how-to-make-a-living-trust-in-idaho)
- [What happens if you die without a will in Idaho](learn.html#what-happens-if-you-die-without-a-will-in-idaho)

## Sources

- [Idaho Code 15-3-1201](https://legislature.idaho.gov/statutesrules/idstat/Title15/T15CH3/SECT15-3-1201/): small estate affidavit

=== how-to-avoid-probate-in-kansas
title: How to avoid probate in Kansas
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Kansas: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-kansas
alt: Tovakin guide to avoiding probate in Kansas
cta: Start your Kansas living trust | trust.html
---
Kansas probate goes through the district court. A transfer on death deed and the small estate affidavit keep many Kansas families out of it.

## Kansas probate at a glance

| Way to avoid probate | Works for | Kansas |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Kansas

**Small estate affidavit.** If your probate assets are worth $75,000 or less, an heir can collect personal property with an affidavit ([K.S.A. 59-1507b](https://www.ksrevisor.gov/statutes/chapters/ch59/059_015_0007b.html)).

## Transfer on death deeds

Kansas allows a transfer on death deed. It takes effect only if recorded during your lifetime ([K.S.A. 59-3501](https://www.ksrevisor.gov/statutes/chapters/ch59/059_035_0001.html)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Kansas online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Kansas. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Kansas](learn.html#how-to-make-a-living-trust-in-kansas) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Kansas?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Kansas?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Kansas?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Kansas guides

- [How to make a will in Kansas](learn.html#how-to-make-a-will-in-kansas)
- [How to make a living trust in Kansas](learn.html#how-to-make-a-living-trust-in-kansas)
- [What happens if you die without a will in Kansas](learn.html#what-happens-if-you-die-without-a-will-in-kansas)

## Sources

- [K.S.A. 59-1507b](https://www.ksrevisor.gov/statutes/chapters/ch59/059_015_0007b.html): small estate affidavit
- [K.S.A. 59-3501](https://www.ksrevisor.gov/statutes/chapters/ch59/059_035_0001.html): transfer on death deeds

=== how-to-avoid-probate-in-maine
title: How to avoid probate in Maine
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Maine: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-maine
alt: Tovakin guide to avoiding probate in Maine
cta: Start your Maine living trust | trust.html
---
Maine probate goes through the county probate court. Maine's transfer on death deed and small estate affidavit give you ways to avoid it.

## Maine probate at a glance

| Way to avoid probate | Works for | Maine |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Maine

**Small estate affidavit.** If your estate is worth $40,000 or less after liens, an amount Maine adjusts for inflation, an heir can collect personal property with an affidavit 30 days after the death ([18-C M.R.S. 3-1201](https://legislature.maine.gov/statutes/18-C/title18-Csec3-1201.html)).

## Transfer on death deeds

Maine allows a transfer on death deed under its Uniform Real Property Transfer on Death Act. It must be recorded before you die ([18-C M.R.S. 6-401 and following](https://legislature.maine.gov/statutes/18-C/title18-Cch6sec0.html)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Maine online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Maine. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Maine](learn.html#how-to-make-a-living-trust-in-maine) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Maine?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Maine?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Maine?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Maine guides

- [How to make a will in Maine](learn.html#how-to-make-a-will-in-maine)
- [How to make a living trust in Maine](learn.html#how-to-make-a-living-trust-in-maine)
- [What happens if you die without a will in Maine](learn.html#what-happens-if-you-die-without-a-will-in-maine)

## Sources

- [18-C M.R.S. 3-1201](https://legislature.maine.gov/statutes/18-C/title18-Csec3-1201.html): small estate affidavit
- [18-C M.R.S. chapter 6](https://legislature.maine.gov/statutes/18-C/title18-Cch6sec0.html): transfer on death deeds

=== how-to-avoid-probate-in-montana
title: How to avoid probate in Montana
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Montana: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-montana
alt: Tovakin guide to avoiding probate in Montana
cta: Start your Montana living trust | trust.html
---
Montana probate goes through the district court. Montana's transfer on death deed and $100,000 small estate limit help many families skip it.

## Montana probate at a glance

| Way to avoid probate | Works for | Montana |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Montana

**Small estate affidavit.** If your probate estate is worth $100,000 or less after liens, an heir can collect property with an affidavit 30 days after the death ([MCA 72-3-1101](https://mca.legmt.gov/bills/mca/title_0720/chapter_0030/part_0110/section_0010/0720-0030-0110-0010.html)).

## Transfer on death deeds

Montana allows a transfer on death deed under its Uniform Real Property Transfer on Death Act. It must be recorded before you die ([MCA 72-6-401 and following](https://mca.legmt.gov/bills/mca/title_0720/chapter_0060/part_0040/sections_index.html)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Montana online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Montana. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Montana](learn.html#how-to-make-a-living-trust-in-montana) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Montana?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Montana?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Montana?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Montana guides

- [How to make a will in Montana](learn.html#how-to-make-a-will-in-montana)
- [How to make a living trust in Montana](learn.html#how-to-make-a-living-trust-in-montana)
- [What happens if you die without a will in Montana](learn.html#what-happens-if-you-die-without-a-will-in-montana)

## Sources

- [MCA 72-3-1101](https://mca.legmt.gov/bills/mca/title_0720/chapter_0030/part_0110/section_0010/0720-0030-0110-0010.html): small estate affidavit
- [MCA Title 72, Chapter 6, Part 4](https://mca.legmt.gov/bills/mca/title_0720/chapter_0060/part_0040/sections_index.html): transfer on death deeds

=== how-to-avoid-probate-in-nebraska
title: How to avoid probate in Nebraska
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Nebraska: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-nebraska
alt: Tovakin guide to avoiding probate in Nebraska
cta: Start your Nebraska living trust | trust.html
---
Nebraska probate goes through the county court. A transfer on death deed and the small estate affidavit keep many Nebraska families out of it.

## Nebraska probate at a glance

| Way to avoid probate | Works for | Nebraska |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Nebraska

**Small estate affidavit.** If your personal property is worth $100,000 or less after liens, an heir can collect it with an affidavit 30 days after the death ([Neb. Rev. Stat. 30-24,125](https://nebraskalegislature.gov/laws/statutes.php?statute=30-24,125)).

## Transfer on death deeds

Nebraska allows a transfer on death deed under its Uniform Real Property Transfer on Death Act. It must be recorded before you die ([Neb. Rev. Stat. 76-3401 and following](https://nebraskalegislature.gov/laws/statutes.php?statute=76-3405)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Nebraska online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Nebraska. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Nebraska](learn.html#how-to-make-a-living-trust-in-nebraska) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Nebraska?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Nebraska?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Nebraska?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Nebraska guides

- [How to make a will in Nebraska](learn.html#how-to-make-a-will-in-nebraska)
- [How to make a living trust in Nebraska](learn.html#how-to-make-a-living-trust-in-nebraska)
- [What happens if you die without a will in Nebraska](learn.html#what-happens-if-you-die-without-a-will-in-nebraska)

## Sources

- [Neb. Rev. Stat. 30-24,125](https://nebraskalegislature.gov/laws/statutes.php?statute=30-24,125): small estate affidavit
- [Neb. Rev. Stat. 76-3405](https://nebraskalegislature.gov/laws/statutes.php?statute=76-3405): transfer on death deeds

=== how-to-avoid-probate-in-new-mexico
title: How to avoid probate in New Mexico
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in New Mexico: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-new-mexico
alt: Tovakin guide to avoiding probate in New Mexico
cta: Start your New Mexico living trust | trust.html
---
New Mexico probate goes through the probate or district court. A transfer on death deed and the small estate affidavit help many families skip it.

## New Mexico probate at a glance

| Way to avoid probate | Works for | New Mexico |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in New Mexico

**Small estate affidavit.** If your estate is worth $50,000 or less after liens, an heir can collect personal property with an affidavit 30 days after the death. It cannot be used for real estate ([NMSA 45-3-1201](https://codes.findlaw.com/nm/chapter-45-uniform-probate-code/nm-st-sect-45-3-1201/)).

## Transfer on death deeds

New Mexico allows a transfer on death deed. It must be recorded before you die ([NMSA 45-6-401 and following](https://law.justia.com/codes/new-mexico/2017/chapter-45/article-6/part-4/)).

**Community property matters.** New Mexico is a [community property state](learn.html#community-property-states).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for New Mexico online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in New Mexico. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in New Mexico](learn.html#how-to-make-a-living-trust-in-new-mexico) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in New Mexico?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in New Mexico?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in New Mexico?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More New Mexico guides

- [How to make a will in New Mexico](learn.html#how-to-make-a-will-in-new-mexico)
- [How to make a living trust in New Mexico](learn.html#how-to-make-a-living-trust-in-new-mexico)
- [What happens if you die without a will in New Mexico](learn.html#what-happens-if-you-die-without-a-will-in-new-mexico)

## Sources

- [NMSA 45-3-1201](https://codes.findlaw.com/nm/chapter-45-uniform-probate-code/nm-st-sect-45-3-1201/): small estate affidavit
- [NMSA 45-6-401 and following](https://law.justia.com/codes/new-mexico/2017/chapter-45/article-6/part-4/): transfer on death deeds

=== how-to-avoid-probate-in-north-dakota
title: How to avoid probate in North Dakota
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in North Dakota: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-north-dakota
alt: Tovakin guide to avoiding probate in North Dakota
cta: Start your North Dakota living trust | trust.html
---
North Dakota probate goes through the district court. A transfer on death deed and the $100,000 small estate affidavit keep many families out of it.

## North Dakota probate at a glance

| Way to avoid probate | Works for | North Dakota |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in North Dakota

**Small estate affidavit.** If your estate is worth $100,000 or less after liens, an heir can collect property with an affidavit 30 days after the death ([N.D.C.C. 30.1-23-01](https://www.ndlegis.gov/cencode/t30-1c23.pdf)).

## Transfer on death deeds

North Dakota allows a transfer on death deed. It must be recorded before you die ([N.D.C.C. chapter 30.1-32.1](https://www.ndlegis.gov/cencode/t30-1c32-1.pdf)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for North Dakota online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in North Dakota. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in North Dakota](learn.html#how-to-make-a-living-trust-in-north-dakota) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in North Dakota?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in North Dakota?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in North Dakota?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More North Dakota guides

- [How to make a will in North Dakota](learn.html#how-to-make-a-will-in-north-dakota)
- [How to make a living trust in North Dakota](learn.html#how-to-make-a-living-trust-in-north-dakota)
- [What happens if you die without a will in North Dakota](learn.html#what-happens-if-you-die-without-a-will-in-north-dakota)

## Sources

- [N.D.C.C. 30.1-23-01](https://www.ndlegis.gov/cencode/t30-1c23.pdf): small estate affidavit
- [N.D.C.C. chapter 30.1-32.1](https://www.ndlegis.gov/cencode/t30-1c32-1.pdf): transfer on death deeds

=== how-to-avoid-probate-in-south-dakota
title: How to avoid probate in South Dakota
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in South Dakota: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-south-dakota
alt: Tovakin guide to avoiding probate in South Dakota
cta: Start your South Dakota living trust | trust.html
---
South Dakota probate goes through the circuit court. A transfer on death deed and the small estate affidavit help many families skip it.

## South Dakota probate at a glance

| Way to avoid probate | Works for | South Dakota |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in South Dakota

**Small estate affidavit.** If your estate is worth $100,000 or less after liens, an heir can collect personal property with an affidavit 30 days after the death ([SDCL 29A-3-1201](https://sdlegislature.gov/Statutes/29A-3-1201)).

## Transfer on death deeds

South Dakota allows a transfer on death deed. It must be recorded before you die ([SDCL 29A-6-401 and following](https://sdlegislature.gov/Statutes/29A-6-403)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for South Dakota online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in South Dakota. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in South Dakota](learn.html#how-to-make-a-living-trust-in-south-dakota) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in South Dakota?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in South Dakota?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in South Dakota?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More South Dakota guides

- [How to make a will in South Dakota](learn.html#how-to-make-a-will-in-south-dakota)
- [How to make a living trust in South Dakota](learn.html#how-to-make-a-living-trust-in-south-dakota)
- [What happens if you die without a will in South Dakota](learn.html#what-happens-if-you-die-without-a-will-in-south-dakota)

## Sources

- [SDCL 29A-3-1201](https://sdlegislature.gov/Statutes/29A-3-1201): small estate affidavit
- [SDCL Title 29A, Chapter 6](https://sdlegislature.gov/Statutes/29A-6-403): transfer on death deeds

=== how-to-avoid-probate-in-vermont
title: How to avoid probate in Vermont
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Vermont: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-vermont
alt: Tovakin guide to avoiding probate in Vermont
cta: Start your Vermont living trust | trust.html
---
Vermont probate goes through the Probate Division of the Superior Court. Vermont's enhanced life estate deed lets you pass your home outside of it.

## Vermont probate at a glance

| Way to avoid probate | Works for | Vermont |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | No, but Vermont has an enhanced life estate deed |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Vermont

**Small estate.** If your estate is only personal property worth $45,000 or less, it can use Vermont's simpler small estate procedure in the Probate Division ([14 V.S.A. 1901](https://legislature.vermont.gov/statutes/fullchapter/14/081)).

## Transfer on death deeds

Vermont does not have a transfer on death deed, but it does have an enhanced life estate deed. You keep full ownership and control for life, can sell or change it without the beneficiary's consent, and the property passes at your death without probate ([27 V.S.A. 651 to 660](https://legislature.vermont.gov/statutes/fullchapter/27/006)).

**Need help with a deed?** For an enhanced life estate deed in Vermont, ask a local real estate attorney, since deed rules vary by state and sometimes by county. To move your home into a living trust instead, [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Vermont. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Vermont](learn.html#how-to-make-a-living-trust-in-vermont) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use an enhanced life estate deed, a living trust, or joint ownership with right of survivorship.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Vermont?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Vermont?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Vermont?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Vermont guides

- [How to make a will in Vermont](learn.html#how-to-make-a-will-in-vermont)
- [How to make a living trust in Vermont](learn.html#how-to-make-a-living-trust-in-vermont)
- [What happens if you die without a will in Vermont](learn.html#what-happens-if-you-die-without-a-will-in-vermont)

## Sources

- [14 V.S.A. chapter 81](https://legislature.vermont.gov/statutes/fullchapter/14/081): small estates
- [27 V.S.A. chapter 6](https://legislature.vermont.gov/statutes/fullchapter/27/006): enhanced life estate deeds

=== how-to-avoid-probate-in-west-virginia
title: How to avoid probate in West Virginia
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in West Virginia: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-west-virginia
alt: Tovakin guide to avoiding probate in West Virginia
cta: Start your West Virginia living trust | trust.html
---
West Virginia probate goes through the county commission. A transfer on death deed and the small estate procedure keep many families out of it.

## West Virginia probate at a glance

| Way to avoid probate | Works for | West Virginia |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in West Virginia

**Small estate affidavit.** If you owned no probate real estate and your small assets are worth $50,000 or less, a successor can file a small estate affidavit with the county clerk 30 days after the death if named as executor, or 60 days otherwise ([W. Va. Code 44-1A](https://code.wvlegislature.gov/44-1A-2/)).

## Transfer on death deeds

West Virginia allows a transfer on death deed. It must be recorded before you die ([W. Va. Code 36-12](https://code.wvlegislature.gov/36-12/)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for West Virginia online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in West Virginia. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in West Virginia](learn.html#how-to-make-a-living-trust-in-west-virginia) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in West Virginia?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in West Virginia?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in West Virginia?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More West Virginia guides

- [How to make a will in West Virginia](learn.html#how-to-make-a-will-in-west-virginia)
- [How to make a living trust in West Virginia](learn.html#how-to-make-a-living-trust-in-west-virginia)
- [What happens if you die without a will in West Virginia](learn.html#what-happens-if-you-die-without-a-will-in-west-virginia)

## Sources

- [W. Va. Code 44-1A](https://code.wvlegislature.gov/44-1A-2/): small estates
- [W. Va. Code 36-12](https://code.wvlegislature.gov/36-12/): transfer on death deeds

=== how-to-avoid-probate-in-wyoming
title: How to avoid probate in Wyoming
category: Probate guides
date: 2026-12-14
summary: Ways to keep your property out of probate in Wyoming: small estate rules, transfer on death options, beneficiary designations and a living trust.
image: learn-avoid-wyoming
alt: Tovakin guide to avoiding probate in Wyoming
cta: Start your Wyoming living trust | trust.html
---
Wyoming probate goes through the district court. Wyoming's small estate limit is one of the highest in the country, and it also allows transfer on death deeds.

## Wyoming probate at a glance

| Way to avoid probate | Works for | Wyoming |
|---|---|---|
| Beneficiary designations | Retirement accounts, life insurance, bank and brokerage accounts | Yes |
| Joint ownership with right of survivorship | Real estate, bank accounts, vehicles | Yes |
| Transfer on death deed | Real estate | Yes |
| Small estate procedure | Smaller estates | Yes, with limits |
| Living trust | Almost any property you put in it | Yes |

## Small estates in Wyoming

**Small estate affidavit.** If your Wyoming estate is worth $400,000 or less after liens, an heir can collect property with an affidavit 30 days after the death. For real estate, a court can issue a summary decree of distribution under the same $400,000 limit ([W.S. 2-1-201 and 2-1-205](https://wyoleg.gov/statutes/compress/title02.pdf)).

## Transfer on death deeds

Wyoming allows a deed or title that transfers property on death. It must be recorded before you die ([W.S. 2-18-103](https://wyoleg.gov/statutes/compress/title02.pdf)).

**Need a deed for your home?** [DeedClaim](https://www.deedclaim.com/) prepares transfer on death deeds for Wyoming online, as well as deeds that move a home into a living trust. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## Beneficiary designations

Retirement accounts, life insurance and annuities go to the beneficiaries you name, not through probate. You can also add a payable on death beneficiary to bank accounts and a transfer on death beneficiary to brokerage accounts. Keep these up to date, and name a backup.

## Joint ownership

Property you own with someone as joint tenants with right of survivorship passes to the surviving owner automatically. It is simple, but it gives the other owner rights now, and it only delays probate until the last owner dies.

## A living trust

A funded living trust is the most complete way to avoid probate in Wyoming. You keep control while you're alive, and your successor trustee transfers everything at your death without court involvement. It only covers property you actually put in it. See [how to make a living trust in Wyoming](learn.html#how-to-make-a-living-trust-in-wyoming) and [how to fund a living trust](learn.html#how-to-fund-a-living-trust).

## Which should you use?

- **Bank, brokerage and retirement accounts:** name beneficiaries.
- **Your home:** Use a transfer on death deed, joint ownership with right of survivorship, or a living trust.
- **Everything together, with one plan:** a living trust, with a pour-over will as a backup.

## Frequently asked questions

**Is probate required in Wyoming?** Only for property that doesn't pass another way. Property with a named beneficiary, joint property and property in a living trust skip probate.

**Does a will avoid probate in Wyoming?** No. A will tells the probate court what you want, but the will itself goes through probate.

**What is the cheapest way to avoid probate in Wyoming?** Beneficiary designations are free. A living trust costs more up front but covers everything in one place.

## More Wyoming guides

- [How to make a will in Wyoming](learn.html#how-to-make-a-will-in-wyoming)
- [How to make a living trust in Wyoming](learn.html#how-to-make-a-living-trust-in-wyoming)
- [What happens if you die without a will in Wyoming](learn.html#what-happens-if-you-die-without-a-will-in-wyoming)

## Sources

- [Wyoming Statutes Title 2](https://wyoleg.gov/statutes/compress/title02.pdf): sections 2-1-201, 2-1-205 and 2-18-103

=== how-much-does-a-living-trust-cost
title: How much does a living trust cost?
category: Trusts
date: 2026-12-22
summary: What a living trust costs with a lawyer, with an online service or on your own, plus the deed, notary and upkeep costs people forget.
image: learn-cost-trust
alt: Illustration of a living trust with a price badge
cta: Start your living trust free | trust.html
related: why-a-living-trust, can-you-make-a-living-trust-without-a-lawyer
---
A living trust often costs about $2,000 or more with a lawyer, or a few hundred dollars with an online service. At Tovakin, a living trust is $249 for one person or $299 for a couple's joint trust. If you own a home, expect a separate, usually smaller cost to move it into the trust.

## Living trust cost by how you make it

| Option | Typical cost | What to know |
|---|---|---|
| Tovakin | $249 for one person, $299 for a couple | One-time price. Built from your answers for your state. You read the whole trust free before you pay |
| Other online services | About $400 to $650 | Check what's included and whether there's a yearly membership |
| Lawyer | About $2,000 or more | Includes legal advice. Ask whether the deed for your home is included |
| Book or blank form | Usually the least | You do all the wording yourself, so mistakes are easier to make |

[FindLaw](https://www.findlaw.com/estate/planning-an-estate/what-does-an-average-estate-plan-cost-detailed-price-analysis.html) says a living trust drafted by a lawyer starts at about $2,000. The figure for other online services covers two large ones we checked in December 2026. Prices vary by city and change over time, so get a quote before you decide.

## What makes a trust cost more

- **Two people instead of one.** Most lawyers and online services charge more for a couple.
- **The documents that come with it.** A full plan usually adds a pour-over will, powers of attorney and health care documents. Compare what each price includes, not just the number.
- **Complicated wishes.** A business, a child with special needs or possible estate tax takes a lawyer's time.
- **More real estate.** Each property needs its own deed.

## Costs after you sign

A trust only controls property that is actually in it, so budget for moving property in.

- **Notary.** Trusts are often signed in front of a notary, and the deed for your home has to be. Fees are usually small.
- **A new deed for your home.** Some people prepare it themselves. Others pay a title company or lawyer.
- **Recording the deed.** The county charges a fee, and it varies. Some places also ask for a tax form or charge a transfer tax, although many exempt a move into your own revocable trust.
- **Bank and investment accounts.** Banks usually don't charge to retitle an account.

See [how to put your house in a living trust](learn.html#how-to-put-your-house-in-a-living-trust) for the steps.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## What it costs to keep a trust

Usually very little. If you are your own trustee, you don't pay anyone to manage it. While you're alive, a revocable trust's income is generally reported on your own tax return, so there is usually no separate trust return to pay for ([26 CFR 1.671-4](https://www.law.cornell.edu/cfr/text/26/1.671-4)).

You may pay later to change the trust, add a new home, or have a bank or professional act as trustee. Some online services also charge a yearly membership, so check for one before you buy.

## What Tovakin charges

- **Living trust on its own:** $249 for one person, or $299 for a couple's joint trust.
- **Trust Package:** $349 for one person, or $479 for a couple's joint trust. It adds a pour-over will, powers of attorney, health care documents and the trust paperwork banks ask for.
- **Changes later:** a trust amendment is $49.
- **No subscription.** Every price is one-time, with a 30-day money-back guarantee.

Answering the questions and reading your whole trust is free. You pay only when you're ready to download. Tovakin doesn't prepare the deed for your home, but your trust comes with steps for moving your property in. See all prices, including any current sale, on the [pricing page](pricing.html).

## Is a trust worth the cost?

A will costs less to make, but property that passes under a will generally goes through probate. A funded trust costs more now and can save your family court fees, legal fees and waiting later. How much it saves depends on your state and what you own.

- **A trust tends to be worth more** if you own a home, own property in more than one state, or want someone to manage things if you can't.
- **A will may be enough** if you own little that would go through probate, or your accounts already name beneficiaries.

Read [Will or living trust: how they differ](learn.html#will-vs-living-trust), or find your state's rules in the [state guides](learn.html).

## Frequently asked questions

**What is the cheapest way to set up a living trust?** Doing it yourself from a book or form costs the least, but you are responsible for all the wording. An online service costs more and builds the document from your answers.

**Is a living trust more expensive than a will?** Usually, yes. At Tovakin a will is $119 and a living trust is $249. See [how much a will costs](learn.html#how-much-does-a-will-cost).

**Do you pay for a living trust every year?** Not usually. There is no yearly government fee for an ordinary revocable living trust in most places, and you don't pay yourself to be trustee.

**How much does it cost to put my house in a trust?** You pay for a deed, a notary and the county's recording fee. The total depends on your county and on who prepares the deed.

## Sources

- [FindLaw: what an average estate plan costs](https://www.findlaw.com/estate/planning-an-estate/what-does-an-average-estate-plan-cost-detailed-price-analysis.html)
- [26 CFR 1.671-4](https://www.law.cornell.edu/cfr/text/26/1.671-4): how a trust you control reports its income

=== how-to-put-your-house-in-a-living-trust
title: How to put your house in a living trust
category: Trusts
date: 2026-12-22
summary: The steps to move your home into a living trust: the new deed, the notary, recording it with the county, and what happens if you have a mortgage.
image: learn-house-trust
alt: Illustration of a living trust with a house badge
cta: Start your living trust free | trust.html
related: how-to-fund-a-living-trust, what-is-probate
---
To put your house in a living trust, you sign a new deed that transfers it from you to yourself as trustee, then record that deed with the county. You need a signed trust first. A mortgage usually doesn't stop you: federal law protects most homeowners who move the home they live in into their own living trust.

## Step by step

**1. Sign your trust.** The trust has to exist before it can own anything.

**2. Find your current deed.** It shows exactly how you own the home and has the legal description you'll need. The county recorder can give you a copy.

**3. Prepare a new deed.** It names you as the current owner and you, as trustee, as the new owner. For example: "Jane Smith, Trustee of the Jane Smith Living Trust dated March 1, 2027."

**4. Sign it in front of a notary.** Everyone who owns the home signs. Some states also require witnesses, or a spouse's signature even if the spouse isn't on the deed.

**5. Record it.** File the deed with the county where the home is, with any tax or exemption form your state requires.

**6. Tell your home insurer.** Ask them to add the trust or trustee to your policy.

**7. Keep the recorded deed with your trust.** List the home on your Schedule A.

A Schedule A alone generally isn't enough. The deed is what moves the house.

## Can you put a house in a trust if you have a mortgage?

Usually, yes. Many mortgages have a "due-on-sale" clause that lets the lender demand full payment if the home changes hands. Federal law stops a lender from using that clause when you move a home with fewer than five units into a living trust, as long as you remain a beneficiary and the move doesn't transfer the right to live there ([12 U.S.C. 1701j-3(d)(8)](https://www.law.cornell.edu/uscode/text/12/1701j-3)).

The federal rule that carries out that law also expects you to keep living in the home, and to agree to tell the lender about later changes if it asks ([12 CFR 191.5](https://www.law.cornell.edu/cfr/text/12/191.5)). If it's a rental or second home, ask your lender in writing before you sign the deed.

- **Your loan doesn't change.** You still owe the same payments on the same terms.
- **Refinancing later.** Some lenders ask you to take the home out of the trust to refinance. If so, remember to deed it back in afterward.

## What to check before you sign the deed

- **Property tax breaks.** Ask the county whether your homestead or senior exemption carries over and whether you need to file a form. Texas, for example, keeps the homestead exemption only when the trust meets certain rules.
- **Transfer tax.** Many states exempt a move into your own revocable trust, but you may still have to file a form. Washington, for example, exempts it from real estate excise tax, but you still file an affidavit.
- **Title insurance.** Newer policies generally keep covering you when you deed the home to your trustee. Older ones may not, so ask your title company.
- **How you own it now.** If you own the home with someone else, a new deed can change what happens when one of you dies. Talk to an attorney before you change a shared title.
- **Co-ops.** A co-op apartment is usually shares in a company, not real estate, so it moves differently and often needs the board's approval.

## Who prepares the deed?

You can prepare it yourself in many places, and some counties offer forms. A mistake in the names or legal description can cause trouble when the home is sold, so many people pay a title company or a lawyer for this one step.

Tovakin makes the trust, not the deed. Your living trust comes with steps for moving your home and accounts into it.

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## What changes once your house is in the trust?

Day to day, very little. As trustee of your own revocable trust, you can still live in the home, sell it, refinance it or take it back out.

- **Income tax.** You are still treated as the owner for federal income tax. That includes the rule that can exclude part of your gain when you sell your main home ([26 CFR 1.121-1](https://www.ecfr.gov/current/title-26/chapter-I/subchapter-A/part-1/subject-group-ECFRb467872627553f1/section-1.121-1)).
- **Creditors.** A revocable trust generally doesn't protect the home from your own creditors.
- **After your death.** Your successor trustee can transfer or sell the home under the trust's terms, generally without probate.

## Other ways to pass on a house

A trust isn't the only way to keep a home out of probate. Some states allow a transfer on death deed, and owners can hold a home jointly with right of survivorship. Your state's "how to avoid probate" page in the [state guides](learn.html) lists what is allowed where you live.

## Frequently asked questions

**Can I put my house in a trust myself?** Often, yes. You need a signed trust, a correct deed, a notary and the county's recording fee. Get help if you're unsure about the deed.

**How long does it take?** Signing the deed takes minutes. How soon you get the recorded copy back depends on your county.

**Do I need my lender's permission?** Generally not for the home you live in, when you remain a beneficiary of the trust. If the home is a rental or second home, ask first.

**What happens if I never move the house in?** The trust doesn't control it. If nothing else passes the home on, it may have to go through probate, even with a [pour-over will](learn.html#what-is-a-pour-over-will).

**What about my other property?** See [how to fund a living trust](learn.html#how-to-fund-a-living-trust) for bank accounts, vehicles and belongings, and [what a living trust costs](learn.html#how-much-does-a-living-trust-cost).

## Sources

- [12 U.S.C. 1701j-3](https://www.law.cornell.edu/uscode/text/12/1701j-3): when a lender can't use a due-on-sale clause
- [12 CFR 191.5](https://www.law.cornell.edu/cfr/text/12/191.5): the federal rule on homes moved into a living trust
- [26 CFR 1.121-1](https://www.ecfr.gov/current/title-26/chapter-I/subchapter-A/part-1/subject-group-ECFRb467872627553f1/section-1.121-1): selling a main home held in a trust
- [Texas Tax Code 11.13](https://statutes.capitol.texas.gov/docviewer/?docName=TX.11.htm): homestead held in a trust
- [Washington Department of Revenue](https://dor.wa.gov/taxes-rates/other-taxes/real-estate-excise-tax/real-estate-excise-tax-exemptions-commonly-used): excise tax exemptions
- [Idaho State Bar](https://isb.idaho.gov/blog/changes-in-the-2021-alta-standard-form-title-insurance-policies-by-s-craig-adams/): changes in the 2021 title insurance policy

=== can-you-make-a-living-trust-without-a-lawyer
title: Can you make a living trust without a lawyer?
category: Trusts
date: 2026-12-22
summary: Yes. You can make your own living trust without a lawyer. Here is what makes it valid, what most often goes wrong, and when a lawyer is worth paying for.
image: learn-lawyer-trust
alt: Illustration of a living trust with a question badge
cta: Start your living trust free | trust.html
related: how-much-does-a-living-trust-cost, why-a-living-trust
---
Yes. You can make your own living trust without hiring a lawyer. It has to meet your state's rules for creating and signing a trust, and you have to move your property into it. Whether a lawyer is worth paying for depends on how complicated your situation is.

## What makes a living trust valid

The details vary by state, but the basics are similar:

- You are an adult of sound mind.
- The trust is in writing and you sign it.
- It names a trustee and at least one beneficiary.
- It says what the trustee must do with the property.
- Property is actually placed in it.

Signing rules differ more than people expect. Three examples:

| State | Rule to know |
|---|---|
| [Texas](learn.html#how-to-make-a-living-trust-in-texas) | Written terms signed by you. State law doesn't require a notary or witnesses for the trust itself |
| [New York](learn.html#how-to-make-a-living-trust-in-new-york) | Must be notarized or signed in front of two witnesses, and must say it is revocable if you want to be able to change it |
| [Washington](learn.html#how-to-make-a-living-trust-in-washington) | Must expressly say it is revocable, or you can't change or cancel it |

Many people sign in front of a notary even where it's optional, because banks and title companies expect it. The [state guides](learn.html) cover the rules in each state Tovakin serves.

## How to make one yourself

- **List what you own** and how each item is titled.
- **Choose your people:** who receives your property, who takes over as successor trustee, and a backup for each.
- **Write the trust,** using an online service, a book or a form made for your state.
- **Sign it** the way your state requires.
- **Move your property in.** Your home needs [a new deed](learn.html#how-to-put-your-house-in-a-living-trust), and banks have their own forms.
- **Sign a [pour-over will](learn.html#what-is-a-pour-over-will)** to catch anything you leave out.

## What most often goes wrong

- **Nothing was moved in.** A trust that never receives the house or accounts may not avoid probate at all.
- **The deed has a mistake.** A wrong name or legal description can hold up a sale later. This is the step where many people pay for help.
- **There is no backup.** If your only successor trustee can't serve, a court may have to appoint someone.
- **It was never updated.** A divorce, a new child or a new home can leave the trust out of date.
- **There is no will.** A trust doesn't replace a will for everything. See [if you have a trust, do you still need a will?](learn.html#do-you-need-a-will-if-you-have-a-trust)

**Need a deed to move your home into your trust?** [DeedClaim](https://www.deedclaim.com/) prepares deeds online for all 50 states. It's a separate company, and we don't receive a fee for mentioning it. Deed rules vary by state and sometimes by county, so a local real estate attorney can also help.

## When a lawyer is worth it

- **Someone you're leaving property to has special needs** and receives government benefits.
- **Your estate may owe estate tax,** federal or state.
- **You own a business** or property in another country.
- **You expect a fight,** or have a blended family with competing expectations.
- **You want an irrevocable trust,** or want to protect property from creditors or long-term care costs. A revocable living trust generally doesn't do that.
- **You have questions about your own situation.** Online services, including Tovakin, can't give legal advice.

You can also do part of it yourself. Some people make the trust online, then pay a lawyer to review it or prepare the deed.

## What it costs each way

A living trust from a lawyer often costs about $2,000 or more. Tovakin's living trust is $249 for one person or $299 for a couple, and you can read the whole document free before you pay. See [how much a living trust costs](learn.html#how-much-does-a-living-trust-cost) for the full comparison.

## Frequently asked questions

**Is a living trust made online legally valid?** It can be, if it meets your state's rules and you sign it correctly. What matters is what the document says and how it's signed, not who prepared it.

**Can I write my own trust by hand?** Your state may allow it, but a trust has more parts than a simple will, so it's easier to leave out something important.

**Do I need a lawyer to change my trust?** Not usually. You sign a written amendment that follows the steps in your trust.

**Do I need a lawyer to make a will?** No state requires one. See [Do I need a lawyer to make a will?](learn.html#do-i-need-a-lawyer-to-make-a-will)

=== do-you-need-a-will-if-you-have-a-trust
title: If you have a trust, do you still need a will?
category: Trusts
date: 2026-12-22
summary: Usually, yes. A living trust only covers what's in it. A pour-over will catches the rest and is where parents name a guardian for their children.
image: learn-trust-and-will
alt: Illustration of a living trust with a plus badge
cta: Start your trust and will free | trust.html?plan=trustonly
related: what-is-a-pour-over-will, will-vs-living-trust
---
Usually, yes. A living trust only controls the property you put in it. A will covers whatever is left out, and it's where parents name a guardian for their children. The will that goes with a living trust is called a pour-over will.

## What a trust can't do on its own

- **It can't reach property you left out.** A forgotten account, a car or a late inheritance stays outside the trust.
- **It usually isn't the place to name a guardian.** Parents generally nominate a guardian for children under 18 in a will.
- **It doesn't name an executor.** If something has to go through court, your will says who handles it.

## What happens if you have a trust but no will?

Property in the trust still passes under the trust. Property outside it, with no beneficiary or joint owner, passes under your state's law for people who die without a will. That may not be who you chose in your trust. See [what happens if you die without a will](learn.html#dying-without-a-will).

## What a pour-over will does

Instead of listing who gets what, a pour-over will leaves everything outside your trust to your trust. Your trust's instructions then decide who receives it, so you have one plan instead of two.

It isn't a way around probate. Property that passes under a pour-over will generally goes through probate first, unless it's small enough for your state's simpler process. That's why it still matters to [move your property into the trust](learn.html#how-to-fund-a-living-trust). Read more in [What is a pour-over will?](learn.html#what-is-a-pour-over-will)

## Which one wins, the trust or the will?

Each controls different property, so they usually don't compete.

| Property | What controls it |
|---|---|
| Property in the trust | The trust |
| Accounts with a named beneficiary | The beneficiary form |
| Property owned jointly with right of survivorship | Passes to the other owner |
| Everything else in your name | Your will |

If your will leaves your house to one person but the house is in your trust, the trust generally decides. In some states, a later will that specifically refers to the trust can change it, so keep the two consistent and make changes to the trust in the trust itself.

## If you already have a will

An older will doesn't cancel when you sign a trust. If it leaves your property directly to people, it may no longer match your plan. A new pour-over will, signed with the trust, can say that it replaces the old one.

## Do you ever need only a will?

Yes. Plenty of people don't need a trust. If you own little that would go through probate, a will on its own may be enough. Compare them in [Will or living trust: how they differ](learn.html#will-vs-living-trust).

## Getting both at Tovakin

The Trust Package includes a living trust and a pour-over will made to work together, plus powers of attorney and health care documents. It is $349 for one person, or $479 for a couple's joint trust. You can answer the questions and read your documents free, and pay only when you download. See [pricing](pricing.html).

## Frequently asked questions

**Does a will override a living trust?** Generally not for property that is in the trust. The trust's terms control that property.

**Does a married couple with one joint trust need two wills?** Usually, yes. Each person signs their own pour-over will, even when they share one trust.

**Should I sign the trust or the will first?** Sign the trust first. The pour-over will refers to it, so the trust should already exist. You can sign both on the same day.

**Do I still need a power of attorney?** A trust covers only the property in it. A [power of attorney](learn.html#what-a-power-of-attorney-lets-someone-do) lets someone handle other money matters if you can't.

=== living-will-vs-will
title: Living will vs. will: what's the difference?
category: Incapacity
date: 2026-12-23
summary: A living will covers medical care while you're alive. A will covers your property after you die. Here is how they differ, and where a living trust fits.
image: learn-living-will-vs-will
alt: Illustration of a living will with a comparison badge
cta: Start your health care directive free | hcd.html
related: how-to-make-a-living-will, what-is-a-will
---
A living will says what medical care you want if you're alive but can't speak for yourself. A last will and testament says who gets your property after you die. They sound alike, but they do different jobs, and one can't replace the other.

## Side by side

| Question | Living will | Last will and testament | Living trust |
|---|---|---|---|
| What it covers | Medical treatment | Your property, and guardians for children | Property you put in the trust |
| When it works | While you're alive, if you can't decide for yourself | After you die | While you're alive and after you die |
| Who follows it | Your doctors and health care agent | Your executor and the probate court | Your trustee |
| Avoids probate | Doesn't apply | Generally no | Generally yes, for property in the trust |

## What a living will does

A living will records your wishes about treatment such as CPR, breathing machines, feeding tubes and comfort care. It's used only if you can't make or communicate your own decisions. It says nothing about money or property.

A living will by itself usually doesn't name anyone to speak for you. That is the job of a health care agent, sometimes called a health care proxy or a medical power of attorney. Many states put both parts in one document, often called an advance directive or health care directive.

## What a last will does

A last will names who receives your property, who handles your estate and who you want to raise your children under 18. It has no effect while you're alive. If you're in the hospital and can't speak, your will can't help your family make medical decisions or pay your bills. See [What is a will?](learn.html#what-is-a-will)

## Where a living trust fits

A living trust is another name that causes confusion. It holds property, not medical wishes. It can let someone you choose manage that property if you can't, and it can pass the property on without probate. See [What is a living trust?](learn.html#what-is-a-living-trust)

## Which ones do you need?

They cover different gaps, so many adults have more than one:

- **Medical decisions:** a health care directive, which can include your living will and name your agent.
- **Money and bills while you're alive:** a [durable power of attorney](learn.html#what-a-power-of-attorney-lets-someone-do).
- **Property after you die:** a will, or a living trust with a pour-over will.

Tovakin's Will Package includes a will, a durable power of attorney, a health care directive and other documents for $199 for one person or $329 for a couple. A health care directive on its own is $49, or $79 for a couple. See [pricing](pricing.html).

## Frequently asked questions

**Is a living will the same as a will?** No. A living will is about medical care while you're alive. A will is about property after you die.

**Is a living will the same as an advance directive?** It's usually one part of it. "Advance directive" is a broader name that can also include naming a health care agent.

**Is a living will the same as a DNR?** No. A do-not-resuscitate order is a medical order signed by a doctor or other health care professional. A living will is a document you write yourself.

**Can I put my medical wishes in my will?** You could write them there, but it's the wrong place. A will is often not read until after a death, when medical wishes no longer matter.

## Sources

- [MedlinePlus: advance care directives](https://medlineplus.gov/ency/patientinstructions/000472.htm)
- [National POLST: advance directives and medical orders](https://polst.org/advance-care-plans)

=== how-to-make-a-living-will
title: How to make a living will
category: Incapacity
date: 2026-12-23
summary: What to put in a living will, how to choose a health care agent, how signing works, and who should get a copy. You don't need a lawyer to make one.
image: learn-make-living-will
alt: Illustration of a health care directive with a checkmark badge
cta: Start your health care directive free | hcd.html
related: living-will-vs-will, does-my-spouse-have-power-of-attorney
---
To make a living will, you decide what medical care you'd want if you couldn't speak for yourself, write it in a document that fits your state's rules, and sign it the way your state requires. You don't need a lawyer. Most people make it together with naming a health care agent, in one document called a health care directive or advance directive.

## Step 1: Think about what matters to you

Start with the big question. If you were seriously ill and not expected to recover, would you want every treatment that might keep you alive, only some, or care focused on comfort? Your doctor can explain what each treatment involves.

## Step 2: Decide what to cover

A living will commonly addresses:

- **CPR,** if your heart or breathing stops.
- **Breathing machines,** and for how long.
- **Feeding tubes and IV fluids.**
- **Dialysis** and other major treatment.
- **Antibiotics** near the end of life.
- **Comfort care,** including pain relief.
- **Organ and tissue donation.**

You don't have to have an answer for everything. You can leave a choice to your agent.

## Step 3: Choose a health care agent

No document can predict every situation. A health care agent is the person who makes medical decisions for you when you can't, using your wishes as a guide. Choose someone who is calm under pressure, will follow your wishes even if they disagree, and can be reached. Name a backup, too.

Then talk with them. A conversation now makes a hard decision easier later.

## Step 4: Use a document that fits your state

The name and rules differ. In New York the main document is a health care proxy. In Texas there is a directive to physicians and a medical power of attorney. In Massachusetts, the health care proxy is the legally recognized document, and a living will is not binding on doctors but still gives them [clear evidence of your wishes](https://www.mass.gov/info-details/massachusetts-law-about-health-care-proxies-and-living-wills).

Many states and hospitals offer free forms. An online service builds the document from your answers and gives you signing steps.

## Step 5: Sign it correctly

This is the step that trips people up. Three examples:

| State | Who must be there |
|---|---|
| [Texas](https://statutes.capitol.texas.gov/docviewer/?docName=HS.166.htm) | A notary, or two witnesses. Some people can't be a witness |
| [Virginia](https://law.lis.virginia.gov/vacode/title54.1/chapter29/section54.1-2983/) | Two adult witnesses |
| [New York](https://www.nysenate.gov/legislation/laws/PBH/2981) | Two adult witnesses, for a health care proxy. Your agent can't be one of them |

As a rule of thumb, don't use your agent, your heirs or your doctor as a witness. A few states don't require any witness or notary, but a signature someone watched is easier to trust.

## Step 6: Give out copies

A living will locked in a safe can't help. Give a copy to your agent, your backup agent, your doctors and your hospital. Keep the original somewhere easy to find, and tell your family where it is.

## Step 7: Review it

Look at it again after a serious diagnosis, a marriage or divorce, a move to another state, or a change in how you feel. To change it, sign a new one and replace the old copies.

## Making yours at Tovakin

Tovakin's health care directive names your agent and backups and records your treatment wishes, using wording for your state. It's $49 for one person or $79 for a couple. The [Powers of Attorney and Health Care Package](pricing.html) adds a durable power of attorney, a HIPAA authorization, dementia care preferences and final wishes for $129, or $199 for a couple. You can answer the questions and read the document free, and pay only when you download.

## Frequently asked questions

**Do I need a lawyer to make a living will?** No. You can use a state form or an online service. Talk to a lawyer if you expect your family to disagree or have questions about your own situation.

**When does a living will take effect?** Only when you can't make or communicate your own medical decisions. Until then, you decide.

**Can I change my mind?** Yes. You can change or cancel it while you're able to make your own decisions.

**Do I also need a POLST?** Usually not if you're healthy. A POLST is a medical order for people who are seriously ill or frail, completed with a health care professional. It works alongside a living will.

**Does my living will let my family see my records?** Not necessarily. A [HIPAA authorization](learn.html#what-is-a-hipaa-authorization) lets the people you name get your medical information.

## Sources

- [MedlinePlus: advance care directives](https://medlineplus.gov/ency/patientinstructions/000472.htm)
- [Mayo Clinic: living wills and advance directives](https://www.mayoclinic.org/living-wills/ART-20046303?p=1)
- [National POLST: who a POLST form is for](https://polst.org/advance-care-plans)
- [Commonwealth of Massachusetts: health care proxies and living wills](https://www.mass.gov/info-details/massachusetts-law-about-health-care-proxies-and-living-wills)

=== how-much-does-a-power-of-attorney-cost
title: How much does a power of attorney cost?
category: Incapacity
date: 2026-12-23
summary: What a power of attorney costs with a lawyer, online or with a free state form, plus the notary and other costs to expect.
image: learn-cost-poa
alt: Illustration of a durable power of attorney with a price badge
cta: Start your power of attorney free | dpoa.html
related: does-my-spouse-have-power-of-attorney, how-long-does-a-power-of-attorney-last
---
A power of attorney can cost nothing if you fill in a free state form, or about $150 to $450 if a lawyer drafts it. At Tovakin, a durable power of attorney is $49 for one person or $79 for a couple. You'll usually pay a small notary fee on top.

## Cost by how you make it

| Option | Typical cost | What to know |
|---|---|---|
| Tovakin | $49 for one person, $79 for a couple | One-time price. Built from your answers for your state. You read the whole document free before you pay |
| Lawyer | About $150 to $450 | Includes legal advice. Often cheaper as part of a full estate plan |
| Free state form | $0 | Many states publish one. You choose the powers and follow the signing rules yourself |

The lawyer range comes from [FindLaw](https://www.findlaw.com/estate/planning-an-estate/what-does-an-average-estate-plan-cost-detailed-price-analysis.html), which notes that costs vary by state.

## Other costs to expect

- **Notary.** Most states call for a notary, and it's a good idea everywhere because banks expect one. Fees are usually small, and some banks do it free for customers.
- **Witnesses.** Some states also require witnesses. They don't usually charge.
- **Recording.** If your agent will sell or manage your real estate, the county may need to record the power of attorney, for a fee.
- **Updates.** If you change your agent or move to another state, you may want to sign a new one.

## Is a health care power of attorney extra?

Usually, yes. A financial power of attorney covers money and property. Medical decisions go in a separate document, called a health care directive, health care proxy or medical power of attorney. FindLaw puts a lawyer's price for one at about $300 to $600.

At Tovakin a health care directive is also $49, or $79 for a couple. The Powers of Attorney and Health Care Package has both, plus a HIPAA authorization, dementia care preferences and final wishes, for $129 for one person or $199 for a couple. See all prices, including any current sale, on the [pricing page](pricing.html).

## What it can cost not to have one

If you can't manage your money and no one has authority to act for you, your family may have to ask a court to appoint a guardian or conservator. That can mean filing fees, lawyers, medical evidence and ongoing reports to the court. The U.S. Department of Justice describes guardianship as a [last resort](https://www.justice.gov/elderjustice/guardianship-overview), and lists a power of attorney as one of the alternatives.

You can sign a power of attorney only while you understand what you're signing. After that, it's too late.

## When a lawyer is worth the price

- You own a business or property in several states.
- You want your agent to make large gifts or change your estate plan.
- You're planning for long-term care costs or government benefits.
- Your family disagrees about who should be in charge.
- You have questions about your own situation. Online services, including Tovakin, can't give legal advice.

## Frequently asked questions

**Can I get a power of attorney for free?** Often, yes. Many states publish a free form. You're responsible for filling it in and signing it correctly.

**Can I make one without a lawyer?** Yes. You sign it yourself, following your state's rules on notaries and witnesses.

**Can I get power of attorney over my parent?** Only your parent can give it, and only while they understand the document. You can't sign up for it on your own.

**Is it a one-time cost?** Usually. There's no yearly fee to keep a power of attorney in effect.

## Sources

- [FindLaw: what an average estate plan costs](https://www.findlaw.com/estate/planning-an-estate/what-does-an-average-estate-plan-cost-detailed-price-analysis.html)
- [U.S. Department of Justice: guardianship overview](https://www.justice.gov/elderjustice/guardianship-overview)

=== how-long-does-a-power-of-attorney-last
title: How long does a power of attorney last?
category: Incapacity
date: 2026-12-23
summary: A durable power of attorney usually lasts until you cancel it or die. Here is what ends one early, and what happens to it after death.
image: learn-poa-lasts
alt: Illustration of a durable power of attorney with a clock badge
cta: Start your power of attorney free | dpoa.html
related: what-a-power-of-attorney-lets-someone-do, does-my-spouse-have-power-of-attorney
---
A durable power of attorney usually lasts until you cancel it or die, unless it lists an end date. It doesn't expire just because it's old. It always ends at death: after that, your agent has no authority, and your will or trust takes over.

## What ends a power of attorney

State laws differ, but these are the common reasons:

- **You die.**
- **You cancel it,** while you still understand what you're doing.
- **It reaches an end date** or finishes the job it was made for, such as one house sale.
- **You become incapacitated and it isn't durable.**
- **Your agent can't serve,** and there is no backup.
- **You divorce your agent.** In many states a divorce ends your ex-spouse's authority unless the document says otherwise. In some, filing for divorce is enough.
- **A court steps in.**

[West Virginia's law](https://code.wvlegislature.gov/39b-1-110/) is a good example, and it's based on a model law that many states have adopted.

## Why "durable" matters

A durable power of attorney keeps working if you lose the ability to make decisions, which is when most families need it. In many states a power of attorney is durable unless it says it isn't. Others, such as [Texas](https://texas.public.law/statutes/tex._est._code_section_751.0021), need wording in the document that says so. To be safe, the document should say it clearly.

## When does it start?

Most take effect as soon as you sign. You can still handle your own affairs, and your agent simply can too. Some start only if you become incapacitated. Those can be slower to use, because someone has to confirm your condition first.

## What happens after death?

The agent's authority stops. They can't pay bills from your account, sell your house or move money, even to cover the funeral. From then on:

- **Property under your will** is handled by your executor, once the court appoints them.
- **Property in a living trust** is handled by your successor trustee.
- **Accounts with a named beneficiary** go to that person.
- **If there is no will,** a court appoints someone. See [what happens if you die without a will](learn.html#dying-without-a-will).

Your agent and your executor can be the same person, but each role needs its own document.

## Can a power of attorney get too old to use?

Not legally, in most cases. In practice, a bank may hesitate over one signed many years ago. A few habits help:

- Give your bank a copy now, and ask if it needs anything else.
- Review it every few years, and after a marriage, divorce or move.
- Name a backup agent in case the first can't serve.

If a bank turns down a valid document, the [Consumer Financial Protection Bureau](https://www.consumerfinance.gov/ask-cfpb/what-is-a-durable-power-of-attorney-en-1151/) suggests asking for a manager or the bank's attorney.

## How to cancel one

Put it in writing, sign it the way your state requires, and tell your agent. Then notify every bank or company that has a copy, and ask for the old copies back. If it was recorded with a county, record the cancellation there too. Signing a new power of attorney [doesn't always cancel the old one](https://code.wvlegislature.gov/39b-1-110/), so the new one should say that it does.

## Frequently asked questions

**Does a power of attorney end at death?** Yes, always. No wording in the document can change that.

**Does a power of attorney expire after a certain number of years?** Not usually. It lasts until something ends it, unless it lists an end date.

**Does it end if I get dementia?** Not if it's durable. But you can't sign a new one once you no longer understand it, so it's worth doing early.

**Can an agent keep acting if they don't know I died?** In many states, something an agent does in good faith before learning of the death [can still count](https://code.wvlegislature.gov/39b-1-110/). They must stop once they know.

You can read more about [what a power of attorney lets someone do](learn.html#what-a-power-of-attorney-lets-someone-do) or [what one costs](learn.html#how-much-does-a-power-of-attorney-cost).

## Sources

- [West Virginia Code 39B-1-110](https://code.wvlegislature.gov/39b-1-110/): when a power of attorney ends
- [West Virginia Code 39B-1-104](https://code.wvlegislature.gov/39B-1-104/): when a power of attorney is durable
- [Texas Estates Code 751.0021](https://texas.public.law/statutes/tex._est._code_section_751.0021): what makes one durable in Texas
- [Consumer Financial Protection Bureau](https://www.consumerfinance.gov/ask-cfpb/what-is-a-durable-power-of-attorney-en-1151/): powers of attorney and banks

=== does-my-spouse-have-power-of-attorney
title: Does my spouse automatically have power of attorney?
category: Incapacity
date: 2026-12-23
summary: No. Marriage doesn't give your spouse power of attorney. Here is what a husband or wife can and can't do without one, for money and for medical care.
image: learn-spouse-poa
alt: Illustration of a durable power of attorney with a wedding rings badge
cta: Start your power of attorney free | dpoa.html
related: how-much-does-a-power-of-attorney-cost, power-of-attorney-and-health-care-directive
---
No. Being married doesn't give your spouse power of attorney. Your spouse can use accounts you own together, and in most states can help with medical decisions, but can't automatically manage property that's in your name alone. For that, you each need to sign a document naming the other.

## What your spouse can and can't do without one

| Situation | Without a power of attorney |
|---|---|
| Joint bank account | Can usually keep using it |
| Bank or investment account in your name only | Generally can't get into it |
| Your IRA or 401(k) | Generally can't manage it or take money out for you |
| A home you own together | Generally can't sell or refinance it without your signature |
| Your Social Security benefits | Has to apply to Social Security to manage them |
| Medical decisions | Often can, but state rules differ |

## Money and property

A joint account helps with everyday bills, but most couples also have something in one name: a retirement account, a car, a business or a house. If you were in a serious accident, your spouse might have to ask a court to be named your guardian or conservator before they could deal with it. A durable power of attorney can avoid that.

**One exception.** Social Security doesn't accept a power of attorney. Someone who will manage your benefits has to [apply to be your representative payee](https://www.ssa.gov/payee/faqrep.htm), even if you're married and share a bank account.

## Medical decisions

Most states have a list of who can make medical decisions if you can't and haven't named anyone. A spouse is [typically first](https://www.merckmanuals.com/home/special-subjects/legal-and-ethical-issues/default-surrogate-decision-making). But the rules aren't the same everywhere, some states have no such law, and the list doesn't tell anyone what you'd want. It can also break down when family members disagree.

A health care directive settles it. You name your spouse, choose a backup and write down your wishes.

**Can the doctor talk to my spouse?** Federal privacy rules [allow a doctor](https://www.hhs.gov/hipaa/for-professionals/faq/488/does-hipaa-permit-a-doctor-to-discuss-a-patients-health-status-with-the-patients-family-and-friends/index.html) to share information with family involved in your care, but don't require it. A [HIPAA authorization](learn.html#what-is-a-hipaa-authorization) makes it clear who may be told.

## If you aren't married

Unmarried partners have even less to rely on. A partner may be far down the medical list or not on it, and has no authority over your accounts. If you want your partner to act for you, put it in writing.

## Should you name your spouse?

Many people do, but you don't have to. Think about whether your spouse is comfortable with money and paperwork, and whether you'd both be affected by the same accident or illness. Always name a backup, such as an adult child or a trusted friend. In many states, a divorce ends your ex-spouse's authority, so review your documents if your marriage changes.

## What each of you needs

One document doesn't cover two people. Each of you signs your own:

- **A durable power of attorney** for money and property.
- **A health care directive** for medical decisions.
- **A HIPAA authorization** for medical information.

Tovakin's [Powers of Attorney and Health Care Package](pricing.html) includes all three for both of you, plus dementia care preferences and final wishes, for $199 per couple. It's $129 for one person. You can answer the questions and read everything free, and pay only when you download.

## Frequently asked questions

**Can my wife or husband sign my name if I'm sick?** Not without legal authority. With a power of attorney, they sign as your agent.

**Is a marriage certificate enough at the bank?** It proves you're married. It doesn't give your spouse authority over an account in your name only.

**We own everything jointly. Do we still need one?** It still helps. Selling a jointly owned home usually takes both signatures, and retirement accounts can't be jointly owned.

**Does a power of attorney take away my control?** No. You can keep making your own decisions, and you can cancel it while you understand what you're doing.

## Sources

- [Social Security Administration: representative payee questions](https://www.ssa.gov/payee/faqrep.htm)
- [Merck Manual: who decides when no one is named](https://www.merckmanuals.com/home/special-subjects/legal-and-ethical-issues/default-surrogate-decision-making)
- [U.S. Department of Health and Human Services: talking with family](https://www.hhs.gov/hipaa/for-professionals/faq/488/does-hipaa-permit-a-doctor-to-discuss-a-patients-health-status-with-the-patients-family-and-friends/index.html)
- [U.S. Department of Justice: guardianship overview](https://www.justice.gov/elderjustice/guardianship-overview)
`;
