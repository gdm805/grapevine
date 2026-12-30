/* Tovakin will builder.
   You should not need to edit this file. The words of the will live in
   will/will-template.js, the signing steps in will/signing-instructions.js,
   and the state rules in will/states.js. */
(function () {
  'use strict';

  var LS_KEY, KIND, buildVars;
  /* the per-state files (will/dpoa, will/hcd, will/hipaa) load on demand; give them the same ?v= stamp as
     this script so a new release is never mixed with an old, cached state file */
  var ASSET_V = (function () {
    var el = document.currentScript || document.querySelector('script[src*="js/will.js"]');
    var m = el && /[?&]v=([^&]+)/.exec(el.src || '');
    return m ? '?v=' + m[1] : '';
  })();
  var LABELS = {
    residuary_pct: 'share', residuary_name: 'beneficiary', trustee_name: 'trustee', cotrustee: 'co-trustee',
    tm1_name: 'trustmaker’s full name', tm2_name: 'second trustmaker’s full name', name1: 'first trustmaker’s full name', name2: 'second trustmaker’s full name',
    trustee_caption: 'trustee’s name', holder_name: 'trustee’s name', certifying_trustee: 'certifying trustee’s name', affiant_name: 'affiant’s full name', signing_city: 'city where you sign', agent_name: 'agent’s name',
    name: 'your full name', name_caps: 'YOUR FULL NAME', city: 'your city', county: 'your county', state: 'your state',
    spouse: 'spouse\u2019s name', guardian: 'guardian', alt_guardian: 'alternate guardian',
    executor: 'personal representative', successor: 'successor', gift: 'gift', recipient: 'recipient',
    beneficiary: 'beneficiary', share: 'share', cont_name: 'contingent beneficiary',
    child: 'child\u2019s name', trust_name: 'name of your trust', the_trust_name: 'the name of your trust', trust_date: 'date of your trust', other_trustmaker: 'other trustmaker',
    co_pr: 'co-personal representative', applies_to: 'child', alternate: 'alternate guardian', prop_fid: 'property fiduciary', prop_alt: 'alternate',
    /* the transfer on death deed (14 Dec 2026) */
    owner1: 'owner’s full name', owner2: 'second owner’s full name', owner1_address: 'owner’s mailing address', owner2_address: 'second owner’s mailing address', owners_text: 'owner’s full name',
    prop_county: 'county where the property is', legal_para: 'legal description of the property', ben_line: 'beneficiary’s full name and mailing address', alt_line: 'backup beneficiary’s full name and mailing address',
    return_name: 'name', return_address: 'mailing address',
    /* the minor travel and medical authorization */
    child_dob: 'date of birth', child_address: 'child’s home address', p1: 'parent’s full name', p1_contact: 'phone and email', p1_address: 'address', p1_phone: 'phone',
    p2: 'second parent’s full name', p2_contact: 'phone and email', p2_address: 'address', p2_phone: 'phone', adult: 'adult’s full name', adult_rel: 'relationship', adult_phone: 'phone', adult_address: 'address',
    depart: 'departure date', 'return': 'return date', travel_end: 'return date plus 7 days', medical_end: 'end date', caregiver_rel: 'relationship', caregiver_phone: 'phone', caregiver_address: 'address',
    backup: 'backup’s full name', backup_rel: 'relationship', backup_phone: 'phone', backup_address: 'address', block_signers: 'names of the people signing', block_doc: 'document title', one_reason_travel: 'reason', one_reason_medical: 'reason'
  };
  var MARK = { fill: '\u0001', close: '\u0002', blank: '\u0003', refOpen: '\u0004', refClose: '\u0005', drop: '\u0006', ans: '\u0007' };
  /* MARK.ans tags each line that is in the document because of an answer (an optional [[if]], or [[each]]), so the unpaid
     preview can keep it readable (lockPreview). toBlocks strips it and sets the block's "ans" flag. */
  function markAns(s) { return s.replace(/(\S)([ \t]*)$/gm, '$1' + MARK.ans + '$2'); }
  /* optional answers: when left empty, the whole line they sit on is left out of the document
     (no "[address]" placeholder). Only use these on lines that say nothing else. */
  var DROP_IF_EMPTY = { address: 1, dob: 1, phone: 1, email: 1, agent_address: 1, trustee_address: 1, expiration_text: 1, limitations: 1, agent_contact: 1 };
  /* dates people may leave blank on purpose: printed as a line to fill in by hand */
  var HAND_BLANK = { signing_date: 1, certification_date: 1, orig_trust_date: 1, restatement_date: 1, trust_date: 1 };
  var ARTICLES = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN', 'ELEVEN', 'TWELVE', 'THIRTEEN', 'FOURTEEN', 'FIFTEEN'];
  var WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  var SURVIVAL = { 30: 'thirty', 45: 'forty-five', 60: 'sixty', 90: 'ninety', 120: 'one hundred twenty' };

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clean(s) {
    return String(s == null ? '' : s).replace(/[\r\n\t]+/g, ' ').replace(/[*|]/g, '').replace(/^[#@\s]+/, '').replace(/\s{2,}/g, ' ').trim();
  }
  /* a phone/email doesn't have to be filled in, but if someone starts typing one we check it looks
     like a whole one before letting them move on -- catches a dropped digit or a cut-off address
     rather than silently saving something nobody could actually call or write to */
  /* a beneficiary written as a trust ("The Trustee of the Jane Doe Supplemental Needs Trust ...") */
  function isTrustName(s) { return /\btrust\b/i.test(String(s || '')); }
  /* SPECIFIC GIFTS: each gift says what kind of recipient it goes to. A gift to a charity or an existing trust
     is made if that organization or trust exists when the gift is made (it can't "survive" anyone), and if it
     doesn't, the gift falls into what's left (no "their descendants"). A person, or "Other", keeps the usual
     survivorship rule. A gift marked "An existing trust" turns on the Gifts to a Trust section whatever the
     trust is called. Gifts saved before this choice existed have no type and work as before. */
  var GIFT_TO = [['PERSON', 'A person'], ['CHARITY', 'A charity'], ['TRUST', 'An existing trust'], ['OTHER', 'Other']];
  var GIFT_TO_PH = { PERSON: 'The person\u2019s full name', CHARITY: 'The charity\u2019s full legal name, city and state', TRUST: 'The trust\u2019s full name and date', OTHER: 'Who or what receives it' };
  function giftEntity(g) { return !!g && (g.to === 'CHARITY' || g.to === 'TRUST'); }
  function giftToSelect(list, i, cur) {
    return '<select class="input" data-list="' + list + '" data-i="' + i + '" data-f="to" data-rerender aria-label="Gift ' + (i + 1) + ' goes to"><option value="">Gift goes to\u2026</option>' +
      GIFT_TO.map(function (o) { return '<option value="' + o[0] + '"' + (cur === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>';
  }
  function giftToPh(t) { return GIFT_TO_PH[t] || 'To whom'; }
  function giftTypeMissing(rows) { return rows.some(function (g) { return !g.to; }); }
  var GIFT_TO_ERR = 'For each gift, choose who it goes to: a person, a charity, an existing trust, or other.';
  /* "Who gets everything else?" in the trust: each beneficiary's type (Greg, 9 Oct 2026). ONGOING = held in a Beneficiary
     Trust with three Distribution Ages (will/trust-template.js, BENEFICIARY TRUSTS); SNT = an existing special needs trust
     (the standby supplemental needs trust is the backup); CHARITY follows Gifts to Charitable Organizations. */
  var RES_TYPES = [['PERSON', 'A person'], ['ONGOING', 'A person, held in an ongoing trust'], ['SNT', 'An existing special needs trust'], ['CHARITY', 'A charity'], ['TRUST', 'Another existing trust']];
  var RES_PH = { PERSON: 'Full name', ONGOING: 'Full name', SNT: 'Name of the special needs trust', CHARITY: 'The charity\u2019s full legal name, city and state', TRUST: 'The trust\u2019s full name and date' };
  var BT_AGES = [18, 21, 25, 30, 35, 40, 45, 50];
  var AGE_WORDS = { 18: 'eighteen', 21: 'twenty-one', 25: 'twenty-five', 30: 'thirty', 35: 'thirty-five', 40: 'forty', 45: 'forty-five', 50: 'fifty' };
  function ageWords(n) { n = parseInt(n, 10); return AGE_WORDS[n] ? AGE_WORDS[n] + ' (' + n + ')' : ''; }
  /* an ongoing (Beneficiary) trust pays out in one, two or three parts, at ages the customer picks (29 Oct 2026, Greg).
     Older saved answers have no "parts" and mean three. */
  function btParts(r) { var n = parseInt(r && r.parts, 10); return n === 1 || n === 2 ? n : 3; }
  function btAges(r) { return ['age1', 'age2', 'age3'].slice(0, btParts(r)).map(function (k) { return r[k]; }); }
  function btAgesPhrase(r) {
    var w = btAges(r).map(ageWords);
    return w.length === 1 ? 'a Distribution Age of ' + w[0] : w.length === 2 ? 'Distribution Ages of ' + w[0] + ' and ' + w[1] : 'Distribution Ages of ' + w[0] + ', ' + w[1] + ', and ' + w[2];
  }
  /* the document flags for which payout patterns appear, so the Beneficiary Trusts article only states the ones used */
  function btFlags(v, list, typeKey) {
    var used = { 1: false, 2: false, 3: false };
    list.forEach(function (r) { if (resType(r) === 'ONGOING' && clean(r.name)) used[btParts(r)] = true; });
    v.bt_any1 = used[1]; v.bt_any2 = used[2]; v.bt_any3 = used[3];
    v.bt_mixed = (used[1] ? 1 : 0) + (used[2] ? 1 : 0) + (used[3] ? 1 : 0) > 1;
    /* the blank template shows every optional part, so all three payout patterns appear there */
    if (BLANK) { v.bt_any1 = v.bt_any2 = v.bt_any3 = v.bt_mixed = true; }
  }
  /* the "how many parts" choice and its ages, under an ongoing-trust beneficiary (will and both trusts) */
  function btAgesHtml(listKey, r, i, who) {
    var n = btParts(r);
    var ageOpts = function (cur) { return '<option value="">Age</option>' + BT_AGES.map(function (x) { return '<option value="' + x + '"' + (String(cur) === String(x) ? ' selected' : '') + '>' + x + '</option>'; }).join(''); };
    var partsSel = '<select class="input bt-parts" data-list="' + listKey + '" data-i="' + i + '" data-f="parts" data-rerender aria-label="How many parts">' +
      [[1, 'All at one age'], [2, 'In two parts'], [3, 'In three parts']].map(function (o) { return '<option value="' + o[0] + '"' + (n === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>';
    var hint = n === 1 ? 'They can ask for their whole share at this age.'
      : n === 2 ? 'Up to half at the first age, and the rest at the second.'
      : 'Up to a third at the first age, half of what\u2019s left at the second, and the rest at the third.';
    return '<div class="bt-ages"><span class="cont-l">They can ask for their share</span>' + partsSel +
      '<span class="cont-l">' + (n === 1 ? 'At this age:' : 'At these ages:') + '</span><div class="bt-age-row">' +
      ['age1', 'age2', 'age3'].slice(0, n).map(function (k, j) { return '<select class="input" data-list="' + listKey + '" data-i="' + i + '" data-f="' + k + '" data-rerender aria-label="' + ['First', 'Second', 'Third'][j] + ' age">' + ageOpts(r[k]) + '</select>'; }).join('') + '</div>' +
      '<span class="hint">' + hint + ' Until then, ' + who + ' can pay for their health, education and support, and their share is protected from their creditors.</span></div>';
  }
  /* rows saved before the type question existed get a type from their name */
  function resType(r) {
    if (r && r.type) return r.type;
    var n = clean(r && r.name); if (!n) return '';
    return isSntName(n) ? 'SNT' : (isTrustName(n) ? 'TRUST' : 'PERSON');
  }
  function isSntName(s) { return /special[\s-]+needs|supplemental[\s-]+needs|\bSNT\b/i.test(String(s || '')); }
  /* turns on the "Gifts to a Trust" section, and the standby supplemental needs trust, only when a trust is named */
  function trustGiftFlags(v, names) {
    names = names.map(clean).filter(Boolean);
    v.has_trust_gift = names.some(function (n) { return isTrustName(n) || isSntName(n); });
    v.has_snt_gift = names.some(isSntName);
  }
  function isCompletePhone(s) { return String(s).replace(/\D/g, '').length >= 10; }
  function isCompleteEmail(s) { return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(String(s).trim()); }
  function numWord(n) { return WORDS[n] || String(n); }
  function capWord(n) { var w = numWord(n); return w.charAt(0).toUpperCase() + w.slice(1); }
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function truthy(v) {
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === 'string') return v !== '' && v !== 'false' && v !== 'no';
    return !!v;
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function longDate(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? MONTHS[+m[2] - 1] + ' ' + (+m[3]) + ', ' + m[1] : ''; }
  function setPath(obj, path, value) { var p = path.split('.'), o = obj; for (var i = 0; i < p.length - 1; i++) { if (o[p[i]] == null) o[p[i]] = {}; o = o[p[i]]; } o[p[p.length - 1]] = value; }

  /* ---------- shared profile: the answers that mean the same thing on every document in a package
     (your own name, address, county, phone, DOB) so someone doing several documents back to back
     only types them once. This pre-fills -- it never hides a step -- so a later document can still
     freely correct a value without having to go back and edit the very first place it was typed.
     PROFILE_MAP's target is either a flat answers[] key, or "list[index].field" for a document whose
     "your name" question is actually an array row (Certification of Trust's trustmakers list). */
  var PROFILE_KEY = 'grapevine.profile.v1';
  var PROFILE_MAP = {
    will: { name: 'name', county: 'county', state: 'state', ageOk: 'ageOk', freeOk: 'freeOk' },
    pourover: { name: 'name', county: 'county', state: 'state', ageOk: 'ageOk', freeOk: 'freeOk' },
    dpoa: { name: 'name', county: 'county', state: 'state', ageOk: 'ageOk', freeOk: 'freeOk' },
    dementia: { name: 'name', state: 'state' },
    hcd: { name: 'name', address: 'address', phone: 'phone', dob: 'dob', state: 'state', ageOk: 'ageOk', freeOk: 'freeOk' },
    hipaa: { name: 'name', dob: 'dob', address: 'address', state: 'state', ageOk: 'ageOk', freeOk: 'freeOk' },
    trust: { name: 'name', county: 'county', state: 'state', ageOk: 'ageOk', freeOk: 'freeOk' },
    trustjoint: { name: 'name1', name2: 'name2', county: 'county', state: 'state', ageOk: 'ageOk', freeOk: 'freeOk' },
    cert: { name: 'trustmakers[0].name', name2: 'trustmakers[1].name', state: 'state' },
    affidavit: { name: 'tm1Name', name2: 'tm2Name', state: 'state' },
    assignment: { name: 'tm1Name', name2: 'tm2Name', state: 'state' },
    finalwishes: { name: 'name', state: 'state' },
    schedulea: { name: 'tm1Name', name2: 'tm2Name', state: 'state' },
    contacts: { name: 'name' },
    petrust: { name: 'name', county: 'county', state: 'state', ageOk: 'ageOk', freeOk: 'freeOk' },
    trustamend: { name: 'name1', name2: 'name2', county: 'county', state: 'state', ageOk: 'ageOk', freeOk: 'freeOk' },
    codicil: { name: 'name', county: 'county', state: 'state', ageOk: 'ageOk', freeOk: 'freeOk' },
    todd: { name: 'name', ageOk: 'ageOk', freeOk: 'freeOk' },
    /* no state here: this document asks the CHILD's home state, which can differ from the parent's */
    minortravel: { name: 'name', address: 'address', phone: 'phone' }
  };
  function readProfile() {
    try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function writeProfile(patch) {
    try {
      var p = readProfile();
      Object.keys(patch).forEach(function (k) { if (patch[k]) p[k] = patch[k]; });
      localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
    } catch (e) { /* storage unavailable: this document still works on its own */ }
  }
  function profileTargetGet(a, target) {
    var m = /^(\w+)\[(\d+)\]\.(\w+)$/.exec(target);
    if (!m) return a[target];
    return ((a[m[1]] || [])[+m[2]] || {})[m[3]];
  }
  function profileTargetSet(a, kind, target, value) {
    var m = /^(\w+)\[(\d+)\]\.(\w+)$/.exec(target);
    if (!m) { if (!a[target]) a[target] = value; return; }
    var listKey = m[1], idx = +m[2], field = m[3];
    a[listKey] = a[listKey] || [];
    while (a[listKey].length <= idx) a[listKey].push(clone((kind.rows || {})[listKey] || {}));
    if (!a[listKey][idx][field]) a[listKey][idx][field] = value;
  }
  /* the second person's copy of a document reads and writes the profile's second-person name
     (name2), not the first person's name -- and never their date of birth or phone number */
  function profileMapFor(kind) {
    var m = PROFILE_MAP[kind.key]; if (!m || !SPOUSE2) return m;
    var out = {};
    Object.keys(m).forEach(function (f) {
      if (f === 'name') out.name2 = m[f];
      else if (f === 'county' || f === 'address' || f === 'state') out[f] = m[f];   /* same household */
      else if (f === 'ageOk' || f === 'freeOk') out[f + '2'] = m[f];              /* the second person's own confirmations */
      else if (f === 'phone' || f === 'dob') out[f + '2'] = m[f];                 /* the second person's own phone and birth date */
    });
    return out;
  }
  function applyProfile(a, kind) {
    var map = profileMapFor(kind); if (!map) return;
    var p = readProfile();
    if ('signingCounty' in a && !a.signingCounty) a.signingCounty = p.signingCounty || p.county || '';
    if ('signingDate' in a && !a.signingDate && p.signingDate) a.signingDate = p.signingDate;
    /* Important Contacts is a household list: for a couple it starts as "First & Second" */
    if (kind.key === 'contacts' && p.name2 && p.name && !a.name) { a.name = p.name + ' & ' + p.name2; return; }
    Object.keys(map).forEach(function (profileField) {
      if (p[profileField]) profileTargetSet(a, kind, map[profileField], p[profileField]);
    });
  }
  function saveProfile(a, kind) {
    if (kind.key === 'contacts') return; /* a household list must never overwrite one person's own name */
    /* where and when the documents are signed: usually one sitting, so each later document starts with the same */
    writeProfile({ signingCounty: a.signingCounty || '', signingDate: a.signingDate || '' });
    var map = profileMapFor(kind); if (!map) return;
    var patch = {};
    Object.keys(map).forEach(function (profileField) {
      var v = profileTargetGet(a, map[profileField]);
      if (v) patch[profileField] = v;
    });
    writeProfile(patch);
  }

  /* ---------- trust facts: the living trust (single or joint) is written first in a Complete package, and
     the documents that go with it -- Certification, Affidavit, Assignment, Schedule A and the pour-over will --
     need the same facts: its name, whether it is joint, the trustmakers, and its dates. The trust saves them
     here; the others fill them in when their own answers are still EMPTY (a value someone typed is never
     overwritten). Dates: a NEW trust is dated the day it is signed (the trust's signing date); a RESTATEMENT
     keeps the original trust date and adds the restatement date (the day the restatement is signed). */
  /* "the" + a trust's name, without doubling it: most names already begin with "The" ("The Alvarez Family
     Trust"), so a sentence like "part of the {{trust_name}}" would read "part of the The Alvarez Family Trust" */
  /* a trust's name always starts with a capital "The" when it has one, wherever it's printed (Greg, 10 Oct 2026) */
  function capThe(n) { return String(n || '').replace(/^the\s+/i, 'The '); }
  /* a NEW trust left unnamed on the first screen is named after its trustmaker(s) once their names are in
     ("The Maria Elena Alvarez Living Trust"; a couple with one last name: "The Maria and John Alvarez Living
     Trust"). trustNameAuto marks a name filled in this way, so it follows the names as they're typed and
     stops the moment someone types a name of their own. A restatement always uses the name typed in. */
  function defaultTrustName(a, key) {
    if (key === 'trustjoint') {
      var n1 = clean(a.name1), n2 = clean(a.name2);
      if (!n1 || !n2) return '';
      var p1 = n1.split(' '), p2 = n2.split(' ');
      if (p1.length > 1 && p2.length > 1 && p1[p1.length - 1].toLowerCase() === p2[p2.length - 1].toLowerCase())
        return 'The ' + p1.slice(0, -1).join(' ') + ' and ' + n2 + ' Living Trust';
      return 'The ' + n1 + ' and ' + n2 + ' Living Trust';
    }
    return clean(a.name) ? 'The ' + clean(a.name) + ' Living Trust' : '';
  }
  function autoTrustName(a, kind) {
    if (kind.key !== 'trust' && kind.key !== 'trustjoint') return;
    if (a.trustType === 'RESTATEMENT') { if (a.trustNameAuto) { a.trustName = ''; a.trustNameAuto = false; } return; }
    /* "What should your trust be called?" (trustNameChoice, Greg 28 Nov 2026): 'auto' = named after the
       Trustmaker(s); 'own' = the name they type. Answers saved before the question: a typed name = 'own'. */
    if (!a.trustNameChoice && clean(a.trustName) && !a.trustNameAuto) a.trustNameChoice = 'own';
    if (a.trustNameChoice === 'own') { if (a.trustNameAuto) { a.trustName = ''; a.trustNameAuto = false; } return; }
    if (a.trustNameChoice === 'auto') a.trustNameAuto = true;
    if (clean(a.trustName) && !a.trustNameAuto) return;
    var d = defaultTrustName(a, kind.key);
    a.trustName = d; a.trustNameAuto = !!d;
  }
  function theTrust(n) { return !n ? '' : (/^the\s/i.test(n) ? capThe(n) : 'The ' + n); }
  /* the trust's name, asked on the About you screen of a NEW trust (it used to be an optional box on the first
     screen, which a package skips when the state carries over -- so the choice was never seen) */
  function trustNameQ(joint) {
    if (answers.trustType === 'RESTATEMENT') return '';
    var d = defaultTrustName(answers, joint ? 'trustjoint' : 'trust');
    var h = field('What should your trust be called?', pills('trustNameChoice', [['auto', joint ? 'Name it after us' : 'Name it after me'], ['own', joint ? 'Choose our own name' : 'Choose my own name']], true),
      d ? 'Named after ' + (joint ? 'you both' : 'you') + ', it is called \u201c' + esc(d) + '.\u201d' : (joint ? 'Named after you both, it is called, for example, \u201cThe Maria and John Alvarez Living Trust.\u201d' : 'Named after you, it is called, for example, \u201cThe Maria Elena Alvarez Living Trust.\u201d'));
    /* switching to "my own name": start from an empty box, not the automatic name */
    if (answers.trustNameChoice === 'own' && answers.trustNameAuto) { answers.trustName = ''; answers.trustNameAuto = false; }
    if (answers.trustNameChoice === 'own') h += field('Name of your trust', text('trustName', 'For example, The Alvarez Family Trust'), 'Starting it with \u201cThe\u201d is common, for example \u201cThe Alvarez Family Trust.\u201d You can change it anytime before you sign.');
    return h;
  }
  function trustNameErrors(a, e) {
    if (a.trustType === 'RESTATEMENT') return;
    if (!a.trustNameChoice) e.push('Choose what your trust should be called.');
    else if (a.trustNameChoice === 'own' && !clean(a.trustName)) e.push('Type the name you want for your trust.');
  }
  /* How property is titled in the trust's name -- the exact wording to give a bank, brokerage or title company:
     "[Name(s)], as (Co-)Trustee(s) of [Trust Name], dated ___, and any amendments made to it" */
  function trustTitle(names, trustName, date, restatedOn) {
    names = (names || []).filter(Boolean);
    var who = names.length ? (names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names[0]) : '____________________';
    var role = names.length > 1 ? 'Co-Trustees' : 'Trustee';
    return who + ', as ' + role + ' of ' + (theTrust(trustName) || '____________________') + ', dated ' + (date || '____________________') +
      (restatedOn ? ', as restated on ' + restatedOn : '') + ', and any amendments made to it';
  }
  var TRUST_FACTS_KEY = 'grapevine.trustfacts.v1';
  function factsFrom(a, key) {
    var restated = a.trustType === 'RESTATEMENT';
    return {
      trustName: clean(a.trustName), joint: key === 'trustjoint',
      restated: restated,
      origDate: restated ? (a.origTrustDate || '') : (a.signingDate || ''),
      restatementDate: restated ? (a.signingDate || '') : '',
      name1: clean(key === 'trustjoint' ? a.name1 : a.name), name2: key === 'trustjoint' ? clean(a.name2) : '',
      signingCounty: a.signingCounty || '', signingDate: a.signingDate || '',
      firstDeathPlan: key === 'trustjoint' ? (a.firstDeathPlan || '') : '',
      poaTrustPowers: '',   /* the trust's power-of-attorney question was removed 18 Oct 2026 */
      people: trustPeopleFrom(a)   /* its successor trustees, for "Same as my trust" */
    };
  }
  function saveTrustFacts(a, kind) {
    if (kind.key !== 'trust' && kind.key !== 'trustjoint') return;
    try { localStorage.setItem(TRUST_FACTS_KEY, JSON.stringify(factsFrom(a, kind.key))); } catch (e) { /* ignore */ }
  }
  /* TRUST PAPERWORK shared answers (grapevine.trustpaper.v1). Schedule A, the Certification of Trust, the
     Affidavit of Trustee and the Assignment all describe the same trust. What one of them has answered -- the
     trust's name and dates, who made it, the current trustees and how they act, the state, and where and when
     it's signed -- fills in the others (only where still empty), and a screen whose answers are all filled in
     is skipped, so the Trust Paperwork package asks each question once. Kept apart from the trust facts above
     (a trust written HERE), so an outside trust's answers never make it look like Tovakin's own trust. */
  var PAPER_KEY = 'grapevine.trustpaper.v1', PAPER_DOCS = ['schedulea', 'cert', 'affidavit', 'assignment'];
  function readPaper() { try { return JSON.parse(localStorage.getItem(PAPER_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function paperNames(a, key) {
    if (key === 'cert') return (a.trustmakers || []).map(function (t) { return clean(t.name); }).filter(Boolean);
    return [clean(a.tm1Name), a.trustType === 'JOINT' ? clean(a.tm2Name) : ''].filter(Boolean);
  }
  function savePaper(a, kind) {
    var k = kind.key;
    if (PAPER_DOCS.indexOf(k) === -1 || !clean(a.trustName)) return;
    var names = paperNames(a, k), trustees = (a.trustees || []).map(function (t) { return clean(t.name); }).filter(Boolean);
    var patch = {
      state: a.state, trustName: clean(a.trustName), origTrustDate: a.origTrustDate, trustRestated: a.trustRestated, restatementDate: a.restatementDate,
      tm1: names[0], tm2: names[1], trustType: k === 'cert' ? (names.length > 1 ? 'JOINT' : (names.length ? 'SINGLE' : '')) : (names.length ? a.trustType : ''),
      trustees: trustees.length ? trustees : undefined, trusteeRule: a.trusteeRule, minSignatures: a.minSignatures,
      signingCounty: a.signingCounty, signingDate: a.signingDate
    };
    try {
      var o = readPaper();
      Object.keys(patch).forEach(function (f) { if (patch[f] !== undefined && patch[f] !== '' && patch[f] !== null) o[f] = patch[f]; });
      localStorage.setItem(PAPER_KEY, JSON.stringify(o));
    } catch (e) { /* ignore */ }
  }
  function applyPaper(a, kind) {
    var k = kind.key;
    if (PAPER_DOCS.indexOf(k) === -1) return;
    var p = readPaper();
    if (!p.trustName) return;
    var fresh = !clean(a.trustName);
    function fill(f, v) { if (!(f in a) || !v) return; if (a[f] === '' || a[f] === undefined) a[f] = v; if (a[f] === v) CARRY_CONFIRMED[f] = 1; }
    ['state', 'trustName', 'origTrustDate', 'trustRestated', 'restatementDate', 'trusteeRule', 'minSignatures', 'signingCounty', 'signingDate'].forEach(function (f) { fill(f, p[f]); });
    if (k === 'cert') {
      if (!(a.trustmakers || []).some(function (t) { return clean(t.name); }) && p.tm1) a.trustmakers = [p.tm1, p.tm2].filter(Boolean).map(function (n) { return { name: n }; });
      if ((a.trustmakers || []).some(function (t) { return clean(t.name); })) CARRY_CONFIRMED.trustmakers = 1;
    } else {
      if (fresh && p.trustType) a.trustType = p.trustType;
      if (a.trustType === p.trustType) CARRY_CONFIRMED.trustType = 1;
      fill('tm1Name', p.tm1); if (a.trustType === 'JOINT') fill('tm2Name', p.tm2); else CARRY_CONFIRMED.tm2Name = 1;
    }
    /* the Affidavit is signed by the person using Tovakin (their name from About you), when they're a trustee */
    if (k === 'affidavit' && !clean(a.affiantName)) {
      var me = clean(readProfile().name);
      if (me && (p.trustees || []).some(function (t) { return sameName(t, me); })) a.affiantName = me;
    }
    if ('trustees' in a && (p.trustees || []).length) {
      if (!(a.trustees || []).some(function (t) { return clean(t.name); })) a.trustees = p.trustees.map(function (n) { return k === 'cert' ? { name: n, address: '' } : { name: n }; });
      CARRY_CONFIRMED.trustees = 1;
    }
  }
  /* AFFIDAVIT OF TRUSTEE, joint trust: who signs. P1 / P2 = one of the Trustmakers; BOTH = each co-trustee
     signs an affidavit of their own (the document holds two complete affidavits, each with its own jurat, so
     each person swears only to their own statements); OTHER (or a single trust) = the name typed in. */
  function affiantBothOk(a) { return a.trustType === 'JOINT' && !!clean(a.tm1Name) && !!clean(a.tm2Name) && (a.jointPhase || 'BOTH_LIVING') === 'BOTH_LIVING'; }
  function affiantList(a) {
    if (a.trustType === 'JOINT' && clean(a.tm1Name) && clean(a.tm2Name)) {
      if (a.affiantWho === 'P1') return [clean(a.tm1Name)];
      if (a.affiantWho === 'P2') return [clean(a.tm2Name)];
      if (a.affiantWho === 'BOTH' && affiantBothOk(a)) return [clean(a.tm1Name), clean(a.tm2Name)];
    }
    return clean(a.affiantName) ? [clean(a.affiantName)] : [];
  }
  /* the saved facts -- or, for a trust written before facts were saved, worked out from the trust's own
     saved answers (joint trust first if both exist and it has a name) */
  function readTrustFacts() {
    var f = null;
    try { f = JSON.parse(localStorage.getItem(TRUST_FACTS_KEY) || 'null'); } catch (e) { f = null; }
    if (f && f.trustName) return f;
    var tries = [['trustjoint', 'grapevine.trustjoint.v1'], ['trust', 'grapevine.trust.v1']];
    for (var i = 0; i < tries.length; i++) {
      try {
        var saved = JSON.parse(localStorage.getItem(tries[i][1]) || 'null');
        if (saved && saved.answers && clean(saved.answers.trustName)) return factsFrom(saved.answers, tries[i][0]);
      } catch (e) { /* ignore */ }
    }
    return null;
  }
  /* true when this document is for the trust written on this site (its name matches the saved trust facts).
     Tovakin's own trust puts no special limits on the Trustee, so the Certification skips that question. */
  function madeHere(a) {
    var f = readTrustFacts();
    return !!(f && f.trustName && clean(a.trustName) === f.trustName);
  }
  /* a joint trust made here with "it all stays with the survivor" has no Family Trust */
  function noFamilyTrust(a) {
    var f = readTrustFacts();
    return madeHere(a) && !!f && f.firstDeathPlan === 'SURVIVOR';
  }
  /* joint trust gifts: one list, each with "when" = P1 (at the first-named Trustmaker's death), P2, or BOTH
     (after both have died). Answers saved before this list existed are brought in: after-both gifts keep
     their timing; a "first of you dies" gift has no owner, so its "when" is left for the person to choose. */
  function jointGiftList(a) {
    var filled = function (g) { return clean(g.description) || clean(g.beneficiary); };
    if ((a.jointGifts || []).some(filled)) return a.jointGifts;
    var old = (a.firstDeathGifts || []).filter(filled).map(function (g) { return Object.assign({}, g, { when: '' }); })
      .concat((a.survivorDeathGifts || []).filter(filled).map(function (g) { return Object.assign({}, g, { when: 'BOTH' }); }));
    return old.length ? old : (a.jointGifts || []);
  }
  function firstName(n) { return clean(n).split(' ')[0] || ''; }
  /* couples: how the roles fit together across a package. In the joint trust the surviving spouse keeps
     serving and the successor trustee steps in after both; in the other documents the spouse can be named
     first, with backups after -- such as the successor trustee from the trust. Information only: nothing is
     filled in for them. */
  function coupleRoleNote(role) {
    /* REMOVED 26 Oct 2026 (Greg): this note no longer shows. */
    return '';
    var p = readProfile(), sh = readShared();
    if (!(p.name2 || sh.marital === 'married' || SPOUSE2)) return '';
    var other = SPOUSE2 ? firstName(p.name) : firstName(p.name2 || sh.spouse);
    return '<p class="hint couple-note"><strong>Spouses and partners:</strong> you can name ' + esc(other || 'your spouse or partner') + ' as your ' + role + ', and name backups after that.' +
      (readTrustFacts() ? ' The successor trustee named in your trust can also be named as a backup here, so the same person steps in under each of your documents.' : '') + '</p>';
  }
  /* the trust made here left its signing date blank (to write in by hand): the trust paperwork doesn't ask
     for that date again -- it prints a blank line to fill in with the same date */
  /* the pour-over will's trust is a NEW trust written here (not a restatement): the will and the trust are signed the
     same day, so the will calls it a trust agreement "of even date herewith" and no trust date is asked (Greg, 12 Oct 2026) */
  function newTrustHere(a) { var f = readTrustFacts(); return madeHere(a) && !!f && !f.restated; }
  function handOrig(a) { var f = readTrustFacts(); return madeHere(a) && !!f && !f.restated && !f.origDate; }
  function handRest(a) { var f = readTrustFacts(); return madeHere(a) && !!f && f.restated && !f.restatementDate; }
  var HAND_DATE_NOTE = '<p class="hint"><strong>Trust date:</strong> you left the signing date blank in your trust, to write in by hand. It prints as a blank line here too. Write in the same date you sign your trust.</p>';
  /* co-trustees of the trust made here act as that trust says: by majority, and both of them when there are
     two (routine administrative acts aside). The Certification and Affidavit must say the same, so for that
     trust the rule is filled in, not chosen. */
  function ownTrustRule(a) {
    if (!madeHere(a)) return null;
    var n = (a.trustees || []).filter(function (t) { return clean(t.name); }).length;
    if (n <= 1) return null;
    return n === 2 ? { rule: 'ALL', min: '' } : { rule: 'MAJORITY', min: String(Math.floor(n / 2) + 1) };
  }
  /* a joint trust made here, with both Trustmakers as the current Co-Trustees: each may act alone on
     that Trustmaker's separate property (the joint trust's Co-Trustee section says so) */
  function ownJointSpouses(a) {
    var f = readTrustFacts();
    if (!ownTrustRule(a) || !f || !f.joint) return false;
    var names = (a.trustees || []).map(function (t) { return clean(t.name); }).filter(Boolean);
    return names.length === 2 && names.some(function (n) { return sameName(n, f.name1); }) && names.some(function (n) { return sameName(n, f.name2); });
  }
  function ownTrustRuleNote(r) {
    return '<p class="hint">Your trust requires ' + (r.rule === 'ALL' ? 'both Co-Trustees to act together' : 'a majority of the Co-Trustees (at least ' + r.min + ') to act') +
      ', except for routine administrative acts. This document says the same, so there is nothing to choose here.</p>';
  }
  var CARRY_CONFIRMED = {};
  function applyTrustFacts(a, kind) {
    var f = readTrustFacts();
    if (f && f.trustName && ['affidavit', 'assignment', 'schedulea'].indexOf(kind.key) > -1) CARRY_CONFIRMED.trustType = 1;
    if (!f || !f.trustName) return;
    function fill(k, v) { if (v && (a[k] === '' || a[k] === undefined)) a[k] = v; }
    var k = kind.key;
    /* the single trust's answer about a power-of-attorney agent carries into that person's power of attorney */
    if (k === 'dpoa') return;
    if (k === 'pourover') {
      fill('trustName', f.trustName); fill('trustDate', f.origDate);
      fill('jointTrust', f.joint ? 'yes' : 'no');
      if (f.joint) fill('otherTrustmaker', clean(a.name) && clean(a.name) === f.name2 ? f.name1 : f.name2);
      return;
    }
    if (['cert', 'affidavit', 'assignment', 'schedulea'].indexOf(k) === -1) return;
    var fresh = !a.trustName;
    fill('trustName', f.trustName); fill('origTrustDate', f.origDate);
    fill('trustRestated', f.restated ? 'yes' : 'no');
    if (f.restated) fill('restatementDate', f.restatementDate);
    /* What Tovakin's own trust says, so these documents don't ask: it is revocable; the Trustmakers are the
       first Trustees, still living; and two Co-Trustees must act together (majority of two = both), except for
       routine administrative acts. Only applied while this document's own answer is untouched. */
    if (fresh) {
      if (k === 'cert') { a.revocability = 'REVOCABLE'; CARRY_CONFIRMED.revocability = 1; if (f.joint) { a.trusteeRule = 'ALL'; CARRY_CONFIRMED.trusteeRule = 1; } }
      if (k === 'assignment') { a.revocability = 'FULLY_REVOCABLE'; CARRY_CONFIRMED.revocability = 1; }
      if (k === 'affidavit') {
        CARRY_CONFIRMED.trustmakerStatus = 1; CARRY_CONFIRMED.jointPhase = 1;
        if (!a.affiantIsSuccessor) { a.affiantIsSuccessor = 'no'; CARRY_CONFIRMED.affiantIsSuccessor = 1; }
        if (f.joint) { a.trusteeRule = 'ALL'; CARRY_CONFIRMED.trusteeRule = 1; }
      }
    }
    /* the trust paperwork is normally signed at the same appointment as the trust */
    fill('signingCounty', f.signingCounty); fill('signingDate', f.signingDate);
    if (k === 'affidavit') {
      fill('affiantName', f.name1);
      if (!(a.trustees || []).some(function (t) { return clean(t.name); })) a.trustees = [f.name1, f.name2].filter(Boolean).map(function (n) { return { name: n }; });
    }
    if (k === 'cert') {
      if (!f.restated) fill('hasAmendments', 'no');
      /* on a Tovakin trust the Trustmakers are the first Trustees */
      if (!(a.trustees || []).some(function (t) { return clean(t.name); })) a.trustees = [f.name1, f.name2].filter(Boolean).map(function (n) { return { name: n, address: '' }; });
    }
    else if (fresh || !clean(a.tm1Name)) a.trustType = f.joint ? 'JOINT' : 'SINGLE';
  }

  /* ---------- shared answers beyond the profile: marital status and spouse, children, the health care agent.
     Same rule as everywhere else: a later document fills these in only where its own answer is still empty. */
  var SHARED_KEY = 'grapevine.shared.v1';
  function readShared() { try { return JSON.parse(localStorage.getItem(SHARED_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function writeShared(patch) {
    try { var o = readShared(); Object.keys(patch).forEach(function (k) { if (patch[k] !== undefined && patch[k] !== '') o[k] = patch[k]; }); localStorage.setItem(SHARED_KEY, JSON.stringify(o)); } catch (e) { /* ignore */ }
  }
  function kidNames(list) { return (list || []).map(function (c) { return clean(c.name); }).filter(Boolean); }
  /* children are shared as { name, rel } with rel from the household's point of view: 'both', 'p1' (first
     person's only) or 'p2' (second person's only). A will's own 'mine'/'spouse' is translated both ways. */
  function kidsShared(list, relOf) { return (list || []).filter(function (c) { return clean(c.name); }).map(function (c) { return { name: clean(c.name), rel: relOf(c.rel) }; }); }
  function willRelToShared(r) { return r === 'mine' ? 'p1' : (r === 'spouse' ? 'p2' : (r === 'both' ? 'both' : '')); }
  function sharedRelToWill(r) { if (r === 'both') return 'both'; if (r === 'p1') return SPOUSE2 ? 'spouse' : 'mine'; if (r === 'p2') return SPOUSE2 ? 'mine' : 'spouse'; return ''; }
  /* ---------- "If your marriage ends, cancel everything about that person?" -- asked in the will, the pour-over
     will and the living trust (Greg, 10 Oct 2026). The first answer is shared, so the next document starts with it
     chosen; if two saved documents disagree, the question shows a notice. A document saved before the will and
     trust asked this always cancelled, so a missing answer counts as "cancel". ---------- */
  var REVOKE_DOCS = { will: ['grapevine.will.v2', 'will'], pourover: ['grapevine.pourover.v1', 'pour-over will'], trust: ['grapevine.trust.v1', 'living trust'] };
  function revokeMarried(a, k) { return k === 'trust' ? (a.maritalStatus === 'MARRIED' || a.maritalStatus === 'PARTNER') : a.marital === 'married'; }
  function revokeQ(docWord) {
    if (!answers.revokeSpouse) answers.revokeSpouse = readShared().revokeSpouse || 'yes';
    var mine = answers.revokeSpouse, other = [];
    Object.keys(REVOKE_DOCS).forEach(function (k) {
      if (k === KIND.key) return;
      try {
        var sv = JSON.parse(localStorage.getItem(REVOKE_DOCS[k][0] + (SPOUSE2 ? '.s2' : '')) || 'null'), a = sv && sv.answers;
        if (a && revokeMarried(a, k) && (a.revokeSpouse === 'no' ? 'no' : 'yes') !== mine) other.push(REVOKE_DOCS[k][1]);
      } catch (e) { /* ignore */ }
    });
    var note = other.length ? '<div class="note revoke-note" role="status"><strong>This doesn’t match your ' + other.join(' and your ') + '.</strong> Your ' + other.join(' and your ') +
      (mine === 'no' ? ' says to cancel it. This ' + docWord + ' now says to keep it.' : ' says to keep it. This ' + docWord + ' now says to cancel it.') +
      ' You can change either one.</div>' : '';
    return field('If your marriage or partnership ends before you die, should everything in this ' + docWord + ' about that person be cancelled?',
      pills('revokeSpouse', [['yes', 'Yes, cancel it'], ['no', 'No, keep it']], true), 'The law of your state may also affect this.') + note;
  }
  function saveShared(a, kind) {
    var k = kind.key;
    if (SPOUSE2) return;   /* the first person's answers are the household's reference */
    if (REVOKE_DOCS[k] && revokeMarried(a, k) && a.revokeSpouse) writeShared({ revokeSpouse: a.revokeSpouse });
    if (k === 'will' || k === 'pourover') {
      writeShared({ marital: a.marital, spouse: a.marital === 'married' ? clean(a.spouse) : '',
        children: a.hasChildren === 'yes' ? kidsShared(a.children, willRelToShared) : (a.hasChildren === 'no' ? [] : undefined) });
    } else if (k === 'trust') {
      writeShared({ marital: a.maritalStatus ? (a.maritalStatus === 'UNMARRIED' ? 'unmarried' : 'married') : '',
        spouse: clean(a.spouse || a.partner), children: kidNames(a.children).length ? kidsShared(a.children, willRelToShared) : undefined });
    } else if (k === 'trustjoint') {
      writeShared({ marital: 'married', spouse: clean(a.name2), children: kidNames(a.children).length ? kidsShared(a.children, function (r) { return r || ''; }) : undefined });
    } else if (k === 'hcd') {
      var succ = (a.wantsBackups === 'no' ? [] : (a.successors || [])).map(function (x) { return clean(x.name); }).filter(Boolean);
      writeShared({ hcAgent: clean(a.agent), hcAgentContact: [clean(a.agentPhone), clean(a.agentEmail)].filter(Boolean).join(' | '), hcAlt1: succ[0] || '', hcAlt2: succ[1] || '' });
    }
  }
  function applyShared(a, kind) {
    var sh = readShared(), k = kind.key;
    function fill(key, v) { if (v && (a[key] === '' || a[key] === undefined)) a[key] = v; }
    var kids = sh.children;
    if (k === 'will' || k === 'pourover') {
      fill('marital', sh.marital);
      if (a.marital === 'married') fill('spouse', SPOUSE2 ? clean(readProfile().name) : sh.spouse);
      if (!a.hasChildren && kids) {
        if (kids.length) { a.hasChildren = 'yes'; a.children = kids.map(function (n) { return typeof n === 'string' ? { name: n, minor: false } : { name: n.name, minor: false, rel: sharedRelToWill(n.rel) }; }); }
        else a.hasChildren = 'no';
      }
    } else if (k === 'trust') {
      if (!a.maritalStatus && sh.marital) a.maritalStatus = sh.marital === 'married' ? 'MARRIED' : 'UNMARRIED';
      if (a.maritalStatus === 'MARRIED') fill('spouse', sh.spouse);
      if (kids && kids.length && !kidNames(a.children).length) a.children = kids.map(function (n) { return typeof n === 'string' ? { name: n } : { name: n.name, rel: sharedRelToWill(n.rel) }; });
    } else if (k === 'trustjoint') {
      if (kids && kids.length && !kidNames(a.children).length) a.children = kids.map(function (n) { return typeof n === 'string' ? { name: n } : { name: n.name, rel: n.rel || '' }; });
    } else if (k === 'hcd') {
      /* where they'll sign starts as the county where they live (one way only: it never changes the home county) */
      fill('signingCounty', clean(readProfile().county));
    } else if (k === 'hipaa' && !SPOUSE2) {
      fill('agentName', sh.hcAgent); fill('agentContact', sh.hcAgentContact); fill('alt1Name', sh.hcAlt1); fill('alt2Name', sh.hcAlt2);
    }
  }

  /* ---------- state rules ---------- */
  function parseStates(txt) {
    var map = {}, list = [];
    String(txt || '').split('\n').forEach(function (line) {
      line = line.trim();
      if (!line || line.indexOf('//') === 0) return;
      var p = line.split('|').map(function (x) { return x.trim(); });
      if (p.length < 4) return;
      var s = { name: p[0], witnesses: parseInt(p[1], 10) || 2, selfProving: /^y/i.test(p[2]), supported: /^y/i.test(p[3]), note: p[4] || '', community: (p[5] || 'none').toLowerCase() };
      var off = window.GVClosedState && window.GVClosedState(s.name);   /* states switched off for launch (js/plans.js) */
      if (off) { s.supported = false; s.note = off; s.closed = true; }
      map[s.name] = s; list.push(s);
    });
    return { map: map, list: list };
  }

  /* ---------- template engine ---------- */
  function parseTemplate(raw) {
    var settings = {};
    var text = String(raw || '').replace(/\r/g, '');
    text = text.replace(/^[ \t]*\/\/.*$\n?/gm, '');
    text = text.replace(/^[ \t]*@set[ \t]+(\w+)[ \t]*=[ \t]*(.*)$\n?/gm, function (_, k, v) { settings[k] = v.trim(); return ''; });
    text = text.replace(/^[ \t]*(\[\[(?:if|elif|else|end|each|include)[^\]]*\]\])[ \t]*\n/gm, '$1');
    var parts = text.split(/(\[\[[^\]]*\]\])/);
    var root = [], stack = [{ nodes: root }];
    parts.forEach(function (p) {
      var m = /^\[\[\s*(if|elif|else|end|each|pagebreak|ref|tail|include)\b\s*(.*?)\s*\]\]$/.exec(p);
      var top = stack[stack.length - 1];
      if (!m) { if (p) top.nodes.push({ t: 'text', v: p }); return; }
      if (m[1] === 'if') { var n = { t: 'if', c: m[2], a: [], b: [] }; top.nodes.push(n); stack.push({ node: n, nodes: n.a }); }
      else if (m[1] === 'each') { var e = { t: 'each', l: m[2], body: [] }; top.nodes.push(e); stack.push({ node: e, nodes: e.body }); }
      else if (m[1] === 'elif') { if (top.node && top.node.t === 'if') { var n2 = { t: 'if', c: m[2], a: [], b: [] }; top.node.b.push(n2); stack[stack.length - 1] = { node: n2, nodes: n2.a }; } }
      else if (m[1] === 'include') { top.nodes.push({ t: 'include', k: m[2] }); }
      else if (m[1] === 'else') { if (top.node && top.node.t === 'if') top.nodes = top.node.b; }
      else if (m[1] === 'end') { if (stack.length > 1) stack.pop(); }
      else if (m[1] === 'ref') { top.nodes.push({ t: 'ref', k: m[2] }); }
      else if (m[1] === 'tail') { top.nodes.push({ t: 'tail' }); }
      else if (m[1] === 'pagebreak') { top.nodes.push({ t: 'text', v: '\n\n@pagebreak\n\n' }); }
    });
    return { settings: settings, nodes: root };
  }
  function cond(c, scope) {
    c = c.trim();
    var m = /^(.+?)\s*(!=|=)\s*(.+)$/.exec(c);
    if (m) {
      var left = scope[m[1].trim()];
      var eq = String(left == null ? '' : left) === m[3].trim();
      return m[2] === '=' ? eq : !eq;
    }
    if (/^not\s+/.test(c)) return !truthy(scope[c.replace(/^not\s+/, '').trim()]);
    return truthy(scope[c]);
  }
  function renderNodes(nodes, scope) {
    var out = '';
    nodes.forEach(function (n) {
      if (n.t === 'text') {
        out += n.v.replace(/\{\{\s*(\w+)\s*\}\}/g, function (_, k) {
          var v = scope[k];
          if (v == null || v === '' || Array.isArray(v)) {
            if (DROP_IF_EMPTY[k]) return MARK.drop;
            if (HAND_BLANK[k]) return '____________________';
            return MARK.blank + '[' + (LABELS[k] || k.replace(/_/g, ' ')) + ']' + MARK.close;
          }
          return MARK.fill + v + MARK.close;
        }).split('\n').filter(function (l) { return l.indexOf(MARK.drop) < 0; }).join('\n');
      } else if (n.t === 'include') {
        var sh = (window.DPOA_SHARED || {})[n.k] || (window.TRUST_SHARED || {})[n.k] || (window.CERT_SHARED || {})[n.k] || (window.AFFIDAVIT_SHARED || {})[n.k] || (window.FINALWISHES_SHARED || {})[n.k] || (window.ASSIGNMENT_SHARED || {})[n.k] || (window.MINORTRAVEL_SHARED || {})[n.k.replace(/^minortravel_/, '')];
        if (sh) out += '\n\n' + renderNodes(parseTemplate(sh).nodes, scope) + '\n\n';
      } else if (n.t === 'tail') {
        out += renderNodes(scope.__tail || [], scope);
      } else if (n.t === 'ref') {
        out += MARK.refOpen + n.k + MARK.refClose;
      } else if (n.t === 'if') {
        /* only an OPTIONAL section an answer switched on (an [[if]] with no [[else]]) counts as the person's own
           text; choosing between two versions of standard wording (single or joint, and so on) does not */
        var yes = cond(n.c, scope), part = renderNodes(yes ? n.a : n.b, scope);
        out += yes && !n.b.length ? markAns(part) : part;
      } else if (n.t === 'each') {
        /* the blank template shows one sample line of each list, with [bracketed] placeholders, so a list
           that is always part of the document (beneficiaries, trustees...) isn't simply missing */
        var list = scope[n.l] || [];
        if (!list.length && BLANK) list = [{}];
        list.forEach(function (item) { out += markAns(renderNodes(n.body, Object.assign({}, scope, item))); });
      }
    });
    return out;
  }

  /* text with simple codes -> simple blocks (used for the screen, the PDF and the Word file) */
  var HEAD = /^(#!|##|#)\s+(.*?)(?:\s*\{#(\w+)\})?$/;
  function titleCase(w) { return w.charAt(0) + w.slice(1).toLowerCase(); }
  /* "ARTICLE SIX" -> "Article Six", "SURVIVOR'S TRUST" -> "Survivor's Trust" (contents page) */
  function headCase(s) {
    var small = { and: 1, of: 1, the: 1, to: 1, a: 1, an: 1, in: 1, for: 1, or: 1, on: 1, by: 1 };
    return String(s).toLowerCase().replace(/[a-z][a-z']*/g, function (w, i) { return i > 0 && small[w] ? w : w.charAt(0).toUpperCase() + w.slice(1); });
  }
  function dropEmptyHeadings(lines) {
    var dead = {};
    function level(l) { var m = HEAD.exec(l.trim()); return m ? m[1] : ''; }
    function filled(i, stops) {
      for (var j = i + 1; j < lines.length; j++) {
        var l = lines[j].trim();
        if (!l || dead[j] || l === '@skipnum' || l === '@pagebreak') continue;
        var lv = level(l);
        if (lv) { if (stops.indexOf(lv) >= 0) return false; continue; }
        return true;
      }
      return false;
    }
    lines.forEach(function (l, i) { if (level(l) === '##' && !filled(i, ['#', '##', '#!'])) dead[i] = true; });
    lines.forEach(function (l, i) {
      if (level(l) !== '#') return;
      for (var j = i + 1; j < lines.length; j++) {
        var x = lines[j].trim();
        if (!x || x === '@skipnum' || x === '@pagebreak') continue;
        var lv = level(x);
        if (lv === '#' || lv === '#!') { dead[i] = true; return; }
        if (lv === '##' && dead[j]) continue;
        return;
      }
      dead[i] = true;
    });
    return lines.filter(function (l, i) { return !dead[i]; });
  }
  function toBlocks(text) {
    text = text.replace(/\n{3,}/g, '\n\n').trim();
    /* headings and bare @-codes never carry the answer tag (headings are always readable in the preview) */
    var lines = text.split('\n').map(function (l) {
      var bare = l.split(MARK.ans).join('');
      return HEAD.test(bare.trim()) || /^\s*@\w+\s*$/.test(bare) ? bare : l;
    });
        /* a section or article heading with nothing under it (an unanswered optional question) is left out of every document */
    lines = dropEmptyHeadings(lines.filter(function (l) { return l.trim() !== '@dropempty'; }));

    /* pass 1: work out every number, so [[ref x]] can say "Article Six" or "Section 6.05" */
    var refs = {}, a = 0, s = 0;
    lines.forEach(function (l) {
      if (l.trim() === '@skipnum') { a++; s = 0; return; }
      var h = HEAD.exec(l.trim());
      if (!h) return;
      if (h[1] === '#') { a++; s = 0; if (h[3]) refs[h[3]] = 'Article ' + titleCase(ARTICLES[a - 1] || String(a)); }
      else if (h[1] === '##') { s++; if (h[3]) refs[h[3]] = 'Section ' + a + '.' + pad(s); }
    });
    function fix(t) { return t.replace(/(\w+)/g, function (_, k) { return refs[k] || '[reference]'; }); }

    var blocks = [], para = [], ul = [];
    a = 0; s = 0;
    function flush() {
      if (para.length) {
        var t = fix(para.join(' '));
        blocks.push({ k: /^\(([a-z]|\d+)\)\s/.test(t) ? 'hang' : 'para', t: t });
        para = [];
      }
      if (ul.length) { blocks.push({ k: 'ul', items: ul.map(fix) }); ul = []; }
    }
    lines.forEach(function (raw) {
      var line = raw.trim(), m;
      if (!line) { flush(); return; }
      if ((m = HEAD.exec(line))) {
        flush();
        if (m[1] === '#!') blocks.push({ k: 'plain', t: fix(m[2]) });
        else if (m[1] === '#') { a++; s = 0; blocks.push({ k: 'article', n: 'ARTICLE ' + (ARTICLES[a - 1] || a), t: fix(m[2]).toUpperCase() }); }
        else { s++; blocks.push({ k: 'section', n: 'Section ' + a + '.' + pad(s), t: fix(m[2]) }); }
      }
      else if (line === '@pagebreak') { flush(); blocks.push({ k: 'break' }); }
      else if (line === '@skipnum') { flush(); a++; s = 0; }
      else if ((m = /^@center\s+(.*)$/.exec(line))) { flush(); blocks.push({ k: 'center', t: fix(m[1]) }); }
      else if ((m = /^@sub\s+(.*)$/.exec(line))) { flush(); blocks.push({ k: 'sub', t: fix(m[1]) }); }
      else if ((m = /^@line\s+(.*)$/.exec(line))) { flush(); blocks.push({ k: 'line', t: fix(m[1]) }); }
      /* a boxed notice, such as the one California requires at the top of a notary certificate */
      else if ((m = /^@box\s+(.*)$/.exec(line))) { flush(); blocks.push({ k: 'box', t: fix(m[1]) }); }
      else if ((m = /^@item\s+(.*)$/.exec(line))) { flush(); blocks.push({ k: 'item', t: fix(m[1]) }); }
      else if ((m = /^@row\s+(.*)$/.exec(line))) {
        flush();
        var i = m[1].lastIndexOf('|');
        blocks.push({ k: 'row', l: fix((i < 0 ? m[1] : m[1].slice(0, i)).trim()), r: i < 0 ? '' : fix(m[1].slice(i + 1).trim()) });
      }
      else if ((m = /^@sign\s+(.*)$/.exec(line))) { flush(); blocks.push({ k: 'sign', t: fix(m[1]) }); }
      else if ((m = /^-\s+(.*)$/.exec(line))) { if (para.length) flush(); ul.push(m[1]); }
      else { if (ul.length) flush(); para.push(line); }
    });
    flush();
    /* move the answer tag from the text onto the block */
    var AR = new RegExp(MARK.ans, 'g');
    blocks.forEach(function (b) {
      ['t', 'l', 'r'].forEach(function (f) { if (typeof b[f] === 'string' && b[f].indexOf(MARK.ans) > -1) { b.ans = true; b[f] = b[f].replace(AR, ''); } });
      if (b.items) b.items = b.items.map(function (x) { if (x.indexOf(MARK.ans) > -1) { b.ans = true; x = x.replace(AR, ''); } return x; });
    });
    return blocks;
  }
  function blocksToHtml(blocks) {
    function inline(t) {
      var h = esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      return h.replace(//g, '<span class="fill">').replace(//g, '<span class="blank">').replace(//g, '</span>');
    }
    /* notary blocks look the same on screen as in the PDF and Word file (js/will-export.js notaryMarks) */
    if (window.GVExport && window.GVExport.notaryMarks) blocks = window.GVExport.notaryMarks(blocks);
    return blocks.map(function (b) {
      var h = one(b);
      return b.ans ? h.replace(/^<(\w+)/, '<$1 data-ans="1"') : h;
    }).join('');
    function one(b) {
      switch (b.k) {
        case 'cover': return '<div class="cover">' + b.lines.map(function (l) { return '<p class="cover-t">' + inline(l) + '</p>'; }).join('') + '<span class="cover-rule"></span>' +
          (b.subs || []).map(function (l) { return '<p class="cover-s">' + inline(l) + '</p>'; }).join('') + (b.dated ? '<p class="cover-d">' + inline(b.dated) + '</p>' : '') + '</div>';
        case 'toc': return '<div class="toc"><p class="toc-h">Table of Contents</p>' + b.items.map(function (it) { return '<p class="toc-i"><span class="toc-n">' + esc(headCase(it.n)) + '</span><span class="toc-t">' + inline(headCase(it.t)) + '</span></p>'; }).join('') + '</div>';
        case 'frontend': return '<div class="pagebreak front-end"></div>';
        case 'plain': return '<h2 class="art-h plain"><span class="art-t">' + inline(b.t) + '</span></h2>';
        case 'article': return '<h2 class="art-h"><span class="art-n">' + b.n + '</span><span class="art-t">' + inline(b.t) + '</span></h2>';
        case 'section': return '<h3 class="sec-h"><span class="sec-n">' + b.n + '</span><span class="sec-t">' + inline(b.t) + '</span></h3>';
        case 'break': return '<div class="pagebreak"></div>';
        case 'center': return '<p class="c">' + inline(b.t) + '</p>';
        case 'sub': return '<p class="subh">' + inline(b.t) + '</p>';
        case 'box': return '<p class="ackbox">' + inline(b.t) + '</p>';
        case 'line':
          if (b.nv || b.nb) return '<p class="ln ' + (b.nv ? 'nv' : 'nb') + (b.nvend ? ' nvend' : '') + (b.nsig ? ' nsig' : '') + (b.nend ? ' nend' : '') + (b.nseal ? ' nseal' : '') + '">' + inline(b.t) + '</p>';
          return '<p class="ln' + (/_{6}/.test(b.t) ? ' ln-sign' : '') + (b.nseal ? ' nseal' : '') + '">' + inline(b.t) + '</p>';
        case 'item': return '<p class="item">' + inline(b.t) + '</p>';
        case 'row': return '<div class="row2"><span class="l">' + inline(b.l) + '</span>' + (b.r ? '<span class="dots"></span><span class="r">' + inline(b.r) + '</span>' : '') + '</div>';
        case 'sign': return '<div class="sig"><span class="sigline"></span><span class="siglabel">' + inline(b.t) + '</span></div>';
        case 'ul': return '<ul>' + b.items.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul>';
        case 'hang':
          /* "(a)" in its own column, so every line of the text starts at the same place */
          var hm = /^(\([a-z0-9]+\))\s+([\s\S]*)$/i.exec(b.t);
          return hm ? '<p class="hang hang-split"><span class="hang-m">' + inline(hm[1]) + '</span><span class="hang-t">' + inline(hm[2]) + '</span></p>' : '<p class="hang">' + inline(b.t) + '</p>';
        default: return '<p' + (b.nb ? ' class="nb' + (b.nend ? ' nend' : '') + '"' : '') + '>' + inline(b.t) + '</p>';
      }
    }
  }
  function toHtml(text) { return blocksToHtml(toBlocks(text)); }
  /* COVER PAGE (every document) and TABLE OF CONTENTS (the will and the trusts), 9 Oct 2026. Built from the
     document's own title lines and article headings, so they always match it. They sit in front of the document,
     unnumbered (js/will-export.js). Left off Louisiana wills, which must be signed on every separate page. */
  var TOC_KINDS = { will: 1, trust: 1, trustjoint: 1 };
  function withFront(blocks) {
    if (!blocks.length) return blocks;
    if ((kindKey === 'will' || kindKey === 'pourover') && answers.state === 'Louisiana') return blocks;
    /* a recorded deed has no cover page: the county records every page, and Texas wants the confidentiality notice at the top of page 1 (Prop. Code 11.008) */
    if (kindKey === 'todd') return blocks;
    var lines = [];
    for (var i = 0; i < blocks.length && blocks[i].k === 'center'; i++) lines.push(blocks[i].t);
    if (!lines.length) lines.push(exportInfo().footer);
    /* two parts in one file: the cover names both */
    if (kindKey === 'minortravel' && minorMedical(answers)) lines = ['**MINOR TRAVEL AND**', '**MEDICAL AUTHORIZATION**'];
    var v = {};
    try { v = buildVars(answers, states, tpl.settings) || {}; } catch (e) { v = {}; }
    var subs = answers.state ? [(answers.state === 'District of Columbia' ? 'District of Columbia' : 'State of ' + answers.state)] : [];
    /* the cover's date (Greg, 28 Nov 2026): a document that asks for the signing date uses its own answer (the Health
       Care Directive asks but never set signing_date, so its cover stayed blank); a document that doesn't ask (Schedule A,
       the wills, power of attorney, dementia preferences, HIPAA, Important Contacts) uses the date given on the
       others, since the documents are signed at one sitting */
    var sd = v.signing_date || '';
    if (!sd && kindKey !== 'minortravel') {   /* signed on its own, not at the sitting for the other documents */
      var own = 'signingDate' in answers ? answers.signingDate : readProfile().signingDate;
      if (own && /^\d{4}-\d{2}-\d{2}$/.test(own)) sd = longDate(own);
    }
    var front = [{ k: 'cover', lines: lines, subs: subs, dated: 'Dated: ' + (sd || '____________________') }];
    if (TOC_KINDS[kindKey]) {
      var items = blocks.filter(function (b) { return b.k === 'article'; }).map(function (b) { return { n: b.n, t: b.t }; });
      if (items.length > 1) front.push({ k: 'toc', items: items });
    }
    front.push({ k: 'frontend' });
    return front.concat(blocks);
  }
  /* a state Tovakin doesn't serve yet (js/plans.js GV_CLOSED_STATES): no document is built for it at all -- not for
     Download PDF, not for a package's combined PDF -- whatever route someone took to get here (23 Oct 2026) */
  function closedState() { var s = states && states.map && states.map[answers.state]; return s && s.closed ? s : null; }
  function docBlocks() {
    var off = closedState();
    if (off) return toBlocks(off.note);
    return withFront(toBlocks(docText()));
  }

  /* the words that change from state to state (pour-over will) */
  function parseStateText(raw) {
    var map = {};
    String(raw || '').replace(/\r/g, '').replace(/^[ \t]*\/\/.*$\n?/gm, '').split(/^=== +/m).slice(1).forEach(function (chunk) {
      var nl = chunk.indexOf('\n'), name = chunk.slice(0, nl).trim(), rest = chunk.slice(nl + 1);
      var cut = rest.search(/^--- tail\s*$/m);
      if (cut < 0) return;
      var d = { community: 'none', no_contest: 'yes', witnesses: '2', notary: 'no' };
      rest.slice(0, cut).split('\n').forEach(function (l) { var m = /^(\w+):\s*(.*)$/.exec(l.trim()); if (m) d[m[1]] = m[2].trim(); });
      var body = rest.slice(cut).replace(/^--- tail\s*\n/, ''), alt = body.search(/^--- tail-will\s*$/m);
      if (alt >= 0) { d.tailWill = parseTemplate(body.slice(alt).replace(/^--- tail-will\s*\n/, '')).nodes; body = body.slice(0, alt); }
      d.tail = parseTemplate(body).nodes;
      map[name] = d;
    });
    return map;
  }

  /* ---------- answers -> blanks ---------- */
  function buildVarsWill(a, states, settings) {
    var v = {}, st = states.map[a.state] || null;
    var wk = willKids(a), kids = wk.own;
    var hasKids = a.hasChildren === 'yes' && kids.length > 0;
    v.stepchildren = a.hasChildren === 'yes' ? wk.step : []; v.has_stepchildren = v.stepchildren.length > 0;
    v.name = clean(a.name); v.name_caps = v.name.toUpperCase(); v.city = clean(a.city);
    v.county = clean(a.county).replace(/\s+county$/i, '');
    v.state = st ? st.name : '';
    v.marital = a.marital ? (a.marital === 'married' ? 'married' : 'unmarried') : ''; v.has_spouse = a.marital === 'married'; v.spouse = clean(a.spouse); v.revoke_spouse = a.revokeSpouse !== 'no';
    v.children_answered = a.hasChildren === 'yes' || a.hasChildren === 'no';
    v.has_children = hasKids; v.has_minor_children = hasKids && kids.some(function (c) { return c.minor; });
    v.children = kids;
    v.guardian = clean(a.guardian); v.alt_guardian = clean(a.altGuardian); v.has_alt_guardian = !!v.alt_guardian;
    /* the first backup guardian stays in altGuardian (where earlier answers saved it); the second is gAlt2 */
    v.guardian_nominations = guardianNoms(a, a.hasChildren === 'yes' ? minorsOf(a) : [], a.altGuardian, 'any child of mine');
    v.prop_fid_yes = v.has_minor_children && a.propFid === 'yes'; v.prop_fid = clean(a.propFidName);
    v.prop_alternates = [a.propAlt1].map(clean).filter(Boolean).map(function (x) { return { prop_alt: x }; });
    v.executor = clean(a.executor);
    v.successors = (a.successors || []).map(function (x) { return { successor: clean(x.name) }; }).filter(function (x) { return x.successor; });
    if (a.wantsBackups === 'no' || planOf(a) === 'one') v.successors = [];
    v.has_successors = v.successors.length > 0;
    /* co-personal representatives (added 19 Oct 2026): the first person named heads the list */
    var wPlan = planOf(a);
    v.pr_co = isCoPlan(wPlan); v.pr_successive = !v.pr_co; v.pr_separate = wPlan === 'separate';
    v.co_prs = !v.pr_co ? [] : [v.executor].concat((a.coPRs || []).map(function (x) { return clean(x.name); })).filter(Boolean).map(function (n) { return { co_pr: n }; });
    v.gifts = (a.gifts || []).map(function (g) { return { gift: clean(g.item), recipient: clean(g.recipient), gift_entity: giftEntity(g), gift_to_trust: g.to === 'TRUST' }; }).filter(function (g) { return g.gift && g.recipient; });
    v.has_gifts = a.wantsGifts === 'yes' && v.gifts.length > 0;
    v.has_entity_gift = v.has_gifts && v.gifts.some(function (g) { return g.gift_entity; });
    /* gifts to a charity follow the "Gifts to Charitable Organizations" section (successor, or a similar charity) */
    var giftTo = (a.wantsGifts === 'yes' ? (a.gifts || []) : []).filter(function (g) { return clean(g.item) && clean(g.recipient); });
    v.gift_charity_any = giftTo.some(function (g) { return g.to === 'CHARITY'; });
    v.gift_trust_any = giftTo.some(function (g) { return g.to === 'TRUST'; });
    v.beneficiaries = (a.beneficiaries || []).filter(function (b) { return clean(b.name); }).map(function (b) {
      var c = b.contingent || 'descendants', nm = clean(b.name), ty = resType(b), snt = ty === 'SNT', tr = snt || ty === 'TRUST';
      /* a trust has no descendants: that choice doesn't apply to one (the others share it, or the remote rule) */
      if (tr && (c === 'descendants' || c === 'charityrule')) c = 'remote';
      if (ty === 'CHARITY' && c === 'descendants') c = 'charityrule';
      return { beneficiary: nm, share: clean(String(b.share || '').replace(/[^\d.]/g, '')), cont_name: clean(b.contName), is_trust: tr, is_snt: snt, res_type: ty,
        is_ongoing: ty === 'ONGOING', bt_age1: ageWords(b.age1), bt_age2: ageWords(b.age2), bt_age3: ageWords(b.age3), bt_ages_phrase: ty === 'ONGOING' ? btAgesPhrase(b) : '',
        snt_for: snt ? clean(b.sntFor) : '', snt_date: snt && b.sntDate ? longDate(b.sntDate) : '',
        cont_charity_rule: !snt && c === 'charityrule',
        cont_descendants: !snt && c === 'descendants', cont_named: !snt && c === 'named', cont_charity: !snt && c === 'charity', cont_others: !snt && c === 'others', cont_remote: !snt && c === 'remote' };
    });
    trustGiftFlags(v, v.gifts.map(function (g) { return g.recipient; }).concat(v.beneficiaries.filter(function (b) { return b.is_trust; }).map(function (b) { return b.beneficiary; }), v.beneficiaries.map(function (b) { return b.cont_name; })));
    if (v.beneficiaries.some(function (b) { return b.is_snt; })) { v.has_snt_gift = true; v.has_trust_gift = true; }
    if (v.beneficiaries.some(function (b) { return b.is_trust; })) v.has_trust_gift = true;
    v.has_beneficiary_trust = BLANK || v.beneficiaries.some(function (b) { return b.is_ongoing; });
    btFlags(v, a.beneficiaries || []);
    /* the "Gifts to Charitable Organizations" section prints only when something goes to a charity (Greg, 12 Oct 2026) */
    v.has_charity = v.gift_charity_any || v.beneficiaries.some(function (b) { return b.res_type === 'CHARITY' || b.cont_charity; });
    if (v.has_gifts && v.gifts.some(function (g) { return g.gift_to_trust; })) v.has_trust_gift = true;
    var days = parseInt(settings.survival_days, 10) || 30;
    v.survival_days = String(days);
    v.survival_words = (SURVIVAL[days] || String(days)) + ' (' + days + ')';
    v.survival_word = SURVIVAL[days] || String(days);
    var w = st ? st.witnesses : 2;
    v.witness_count = numWord(w); v.two_witnesses = w === 2;
    v.witness_slots = []; for (var i = 1; i <= w; i++) v.witness_slots.push({ n: i, n_word: capWord(i) });
    v.self_proving = st ? st.selfProving : false;
    v.state_note = st ? st.note : '';
    var sx = stateText[a.state] || null;
    v.cp_quasi = !!sx && sx.community === 'quasi'; v.cp_plain = !!sx && sx.community === 'plain'; v.homestead = !!sx && sx.community === 'homestead'; v.cp_marital = !!sx && sx.community === 'marital';
    v.is_louisiana = a.state === 'Louisiana';   /* Louisiana civil-law provisions: tutor, executor, independent administration, forced heirship */
    v.no_contest_yes = sx ? sx.no_contest !== 'no' : true;
    v.__tail = sx ? (sx.tailWill || sx.tail) : [];
    petVars(a, v);
    return v;
  }

  /* ---------- what the person is asked ---------- */
  var EMPTY_WILL = {
    state: '', ageOk: false, freeOk: false,
    name: '', county: '', signingCounty: '', signingDate: '', marital: '', spouse: '', revokeSpouse: '',
    hasChildren: '', children: [{ name: '', minor: false }],
    guardian: '', altGuardian: '', gAlt2: '', guardianMode: 'same', eachGuardian: {},
    propFid: '', propFidName: '', propAlt1: '',
    executor: '', successors: [{ name: '' }], coPRs: [{ name: '' }],
    wantsGifts: '', gifts: [{ item: '', to: '', recipient: '' }],
    residuary: '', beneficiaries: [{ name: '', share: '', contingent: 'descendants', contName: '' }]
  };
  var ROWS_WILL = {
    children: { name: '', minor: false }, successors: { name: '' }, coPRs: { name: '' }, gifts: { item: '', to: '', recipient: '' },
    beneficiaries: { name: '', share: '', contingent: 'descendants', contName: '' }
  };
  /* UNDER 18 (Greg, 28 Nov 2026): "Are any of your children under 18?" is its own Yes/No question (anyMinors).
     The small per-child "Under 18" box was easy to miss -- and children carried over from the trust all
     arrive unticked -- so the guardian questions and the will's Guardian article were silently left out.
     No = no child is a minor; Yes with one of your own children = that child; Yes with more = the ones ticked.
     Answers saved before this question existed: a ticked child counts as Yes. */
  function syncMinors(a) {
    if (!a || a.hasChildren !== 'yes') return;
    var kids = a.children || [];
    if (!a.anyMinors && kids.some(function (c) { return clean(c.name) && c.minor; })) a.anyMinors = 'yes';
    var own = kids.filter(function (c) { return clean(c.name) && c.rel !== 'spouse'; });
    if (a.anyMinors === 'no') kids.forEach(function (c) { c.minor = false; });
    else if (a.anyMinors === 'yes' && own.length === 1) own[0].minor = true;
  }
  function hasMinor(a) {
    syncMinors(a);
    return a.hasChildren === 'yes' && (a.children || []).some(function (c) { return clean(c.name) && c.minor; });
  }
  var STEPS_WILL = [
    { id: 'start', label: 'Where you live' },
    { id: 'about', label: 'About you' },
    { id: 'children', label: 'Children' },
    { id: 'guardian', label: 'Guardian', show: hasMinor },
    { id: 'propfid', label: 'Property for a minor', show: hasMinor },
    { id: 'executor', label: 'Personal representative' },
    { id: 'gifts', label: 'Special gifts' },
    { id: 'pets', label: 'Pets' },
    { id: 'residuary', label: 'Everything else' },
    { id: 'review', label: 'Review and sign' }
  ];
  /* a state where Tovakin isn't available (GV_CLOSED_STATES in js/plans.js) stops every document on its first screen */
  function validateStep(id) {
    var e = KIND.validate(id);
    if (id === 'start' && asksWho() && !answers.forWho) e.push('Choose who this is for.');
    var closed = id === 'start' && window.GVClosedState && window.GVClosedState(answers.state);
    return closed && e.indexOf(closed) === -1 ? e.concat([closed]) : e;
  }
  function visibleSteps(a) { return KIND.steps.filter(function (s) { return !s.show || s.show(a); }); }
  /* the screens before the last one that still have something missing (the same checks Continue makes) */
  function missingSteps() {
    return visibleSteps(answers).filter(function (s) {
      if (s.id === 'review') return false;
      try { return validateStep(s.id).length > 0; } catch (e) { return false; }
    });
  }

  /* ---------- boot ---------- */
  var root = document.getElementById('will-app');
  if (!root) return;

  var kindKey = { pourover: 'pourover', dpoa: 'dpoa', dementia: 'dementia', hcd: 'hcd', hipaa: 'hipaa', trust: 'trust', trustjoint: 'trustjoint', cert: 'cert', affidavit: 'affidavit', assignment: 'assignment', finalwishes: 'finalwishes', contacts: 'contacts', schedulea: 'schedulea', petrust: 'petrust', trustamend: 'trustamend', codicil: 'codicil', todd: 'todd', minortravel: 'minortravel' }[root.getAttribute('data-kind')] || 'will';
  var SPOUSE2 = false;
  try { SPOUSE2 = new URLSearchParams(location.search).get('spouse') === '2' && ['will', 'pourover', 'dpoa', 'hcd', 'dementia', 'hipaa', 'finalwishes'].indexOf(kindKey) > -1; } catch (e) { /* first-person copy */ }
  var docId = kindKey + (SPOUSE2 ? ':2' : '');
  var GLOBALS = { will: ['WILL_STATES', 'WILL_TEMPLATE', 'WILL_SIGNING'], pourover: ['WILL_STATES', 'WILL_POUR_OVER_TEMPLATE', 'WILL_POUR_OVER_SIGNING'], dpoa: ['WILL_STATES', 'DPOA_TEMPLATE', 'DPOA_SIGNING'], dementia: ['WILL_STATES', 'DEMENTIA_TEMPLATE', 'DEMENTIA_SIGNING'], hcd: ['WILL_STATES', 'HCD_TEMPLATE', 'HCD_SIGNING'], hipaa: ['WILL_STATES', 'HIPAA_TEMPLATE', 'HIPAA_SIGNING'], trust: ['WILL_STATES', 'TRUST_TEMPLATE', 'TRUST_SIGNING'], trustjoint: ['WILL_STATES', 'TRUST_JOINT_TEMPLATE', 'TRUST_SIGNING'], cert: ['WILL_STATES', 'CERT_TEMPLATE', 'CERT_SIGNING'], affidavit: ['WILL_STATES', 'AFFIDAVIT_TEMPLATE', 'AFFIDAVIT_SIGNING'], assignment: ['WILL_STATES', 'ASSIGNMENT_TEMPLATE', 'ASSIGNMENT_SIGNING'], finalwishes: ['WILL_STATES', 'FINALWISHES_TEMPLATE', 'FINALWISHES_SIGNING'], contacts: ['WILL_STATES', 'CONTACTS_TEMPLATE', 'CONTACTS_SIGNING'], schedulea: ['WILL_STATES', 'SCHEDULEA_TEMPLATE', 'SCHEDULEA_SIGNING'], petrust: ['WILL_STATES', 'PETRUST_TEMPLATE', 'PETRUST_SIGNING'], trustamend: ['WILL_STATES', 'TRUSTAMEND_TEMPLATE', 'TRUSTAMEND_SIGNING'], codicil: ['WILL_STATES', 'CODICIL_TEMPLATE', 'CODICIL_SIGNING'], todd: ['WILL_STATES', 'TODD_TEMPLATE', 'TODD_SIGNING'], minortravel: ['WILL_STATES', 'MINORTRAVEL_TEMPLATE', 'MINORTRAVEL_SIGNING'] }[kindKey];
  var states = parseStates(window[GLOBALS[0]]);
  var tpl = parseTemplate(window[GLOBALS[1]]);
  var sign = parseTemplate(window[GLOBALS[2]]);
  var stateText = parseStateText(window.WILL_STATE_TEXT);
  /* the watermark: GV_SAMPLE_WATERMARK in js/plans.js -- 'unpaid' means only until this document is paid for */
  var wmSetting = window.GV_SAMPLE_WATERMARK;
  var wmOn = wmSetting === 'unpaid' ? !(window.GVPay && window.GVPay.hasPaid(kindKey)) : wmSetting !== false;
  var draft = wmOn && /^y/i.test(tpl.settings.draft_watermark || 'yes');
  var draftLabel = tpl.settings.draft_label || 'Preview - Not for Signing';

  var stepEl = document.getElementById('will-step');
  var progEl = document.getElementById('will-progress');
  var docEl = document.getElementById('will-doc');
  var layout = document.getElementById('will-layout');
  var draftBar = document.getElementById('draft-bar');
  if (draftBar) draftBar.hidden = !draft;
  /* "watermark until paid": the preview is a sample, the paid download isn't -- say so, instead of the
     page's built-in "starter text, can't be signed" notice (which is right only when every copy is a sample) */
  if (draftBar && draft && wmSetting === 'unpaid') {
    var barBox = draftBar.querySelector('.container') || draftBar;
    barBox.innerHTML = '<strong>Preview - Not for Signing.</strong> Once you pay for this document, your downloaded PDF comes out clean, ready to print and sign.';
  }

  /* ---------- the document ---------- */
  /* SIGNING COUNTY IN THE NOTARY BLOCK (30 Oct 2026): when the customer has said which county they'll sign in,
     the notary venue line ("County of ____") and an "Executed in ____ County" line carry it instead of a blank.
     A power of attorney governed by another state's law keeps the blank (the county list is the home state's). */
  /* SIGNING DATE INSIDE THE DOCUMENT (Greg, 28 Nov 2026): the will, pour-over will, power of attorney, health care
     directive, dementia preferences, HIPAA authorization, Schedule A and codicil print their date lines from state
     text with blanks. When a signing date has been given (this document's own, or the one shared from the others),
     those blanks are filled in: the signer's date, the witnesses' date lines and the notary's date (the trust already
     fills the notary's date the same way). Left blank on purpose: a date line under an agent's, proxy's or
     representative's acceptance (they may sign another day), the date of another document ("power of attorney dated
     ___"), and commission or expiration dates. */
  var DATE_FILL_KINDS = { will: 1, pourover: 1, dpoa: 1, hcd: 1, dementia: 1, hipaa: 1, schedulea: 1, codicil: 1 };
  function ordinalDay(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function fillSignDates(t, iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return t;
    var year = m[1], month = MONTHS[+m[2] - 1], day = +m[3], full = month + ' ' + day + ', ' + year, dayOf = ordinalDay(day) + ' day of ' + month;
    var B = '_{3,}';
    var SKIP_LINE = /\b(agent|advocate|proxy|representative|attorney-in-fact|authority to act|I accept|accept the duties|accept appointment|willing to serve)\b/i;
    var lines = t.split('\n');
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      if (ln.indexOf('___') === -1) continue;
      /* whose date line is this? an acceptance by an agent or representative stays blank */
      /* only signature lines, short lines and first-person statements by a named person ("I, [name], accept") count (a witness's "I declare ... I am not the agent" does not), so a long paragraph
         that merely mentions "an agent" doesn't stop the principal's own date */
      var ctx = lines.slice(Math.max(0, i - 3), i + 1).filter(function (x) { x = x.trim(); return x.charAt(0) === '@' || x.length < 200 || /^I, /.test(x); }).join(' ');
      if (SKIP_LINE.test(ctx) && !/\bPrincipal'?s? Signature|Signature of Principal|Testator|Declarant/i.test(lines.slice(Math.max(0, i - 2), i).join(' '))) continue;
      ln = ln
        /* "this ___ day of ___, 20___" and its variations */
        .replace(new RegExp('\\b(this|the) ' + B + ' day of the month of ' + B + '(?: of the year ' + B + ')?', 'gi'), function (x, w) { return w + ' ' + ordinalDay(day) + ' day of the month of ' + month + ' of the year ' + year; })
        .replace(new RegExp('\\b(this|the) ' + B + ' day of ' + B + ',? A\\.D\\.,? ' + B, 'gi'), function (x, w) { return w + ' ' + dayOf + ', A.D., ' + year; })
        .replace(new RegExp('\\b(this|the) ' + B + ' day of ' + B + '(?:,? (?:in the year )?(?:20 ?_{2,}|' + B + '))?', 'gi'), function (x, w) { return w + ' ' + dayOf + ', ' + year; })

        /* "___, 20___" -- not the date of another document ("power of attorney dated ___, 20___") */
        .replace(new RegExp('(^|[^A-Za-z])(dated\\s*)?' + B + ',? ?20 ?_{2,}', 'g'), function (x, pre, dated) { return dated && /[a-z]/.test(dated.charAt(0)) ? x : pre + (dated || '') + full; })
        /* signature-block date lines: "Date: ___", "DATED: ___", "Date ___", "Doc. Date: ___", "Date of notarial act: ___" */
        .replace(new RegExp('^(@line\\s+(?:DATED|Dated|Date|\\(Date\\)|Doc\\. Date|Date of notarial act)\\s*:?\\s*)' + B, ''), function (x, lab) { return lab + full; })
        .replace(new RegExp('(\\bSignature: _{3,}\\s+Date:\\s*)' + B, 'g'), function (x, lab) { return lab + full; })
        /* the notary's "before me on ___", "On ___, before me", "signed my name on ___" */
        .replace(new RegExp('(\\b(?:before me|signed my name|executed|Executed|acknowledged)(?: [^_]{0,40})? on )' + B + '(\\s*\\((?:D|d)ate\\))?', 'g'), function (x, lab, paren) { return /expire/i.test(lab) ? x : lab + full; })
        .replace(new RegExp('(^|@line\\s+|[.;]\\s+)(On )' + B + '(,? before me)', 'g'), function (x, pre, on, rest) { return pre + on + full + rest; })
        .replace(new RegExp('(\\bsign my name to this [^_]{0,80}? on )' + B, 'g'), function (x, lab) { return lab + full; })
        .replace(new RegExp('(\\ball on )' + B + '( \\(date\\))', 'g'), function (x, lab) { return lab + full; });
      /* any other notary or oath line: "... before me ... on ___." / "on: (Date) ___" */
      if (/before me|sworn|acknowledged|subscribed/i.test(ln) && !/expire/i.test(ln))
        ln = ln.replace(new RegExp('(\\bon:?(?: \\((?:D|d)ate\\))? )' + B + '(?=[\\s.,;]|$)', 'g'), function (x, lab) { return lab + full; });
      lines[i] = ln;
    }
    return lines.join('\n');
  }
  function docText() {
    var t = withSignCounty(docTextRaw());
    if (BLANK || !DATE_FILL_KINDS[kindKey]) return t;
    return fillSignDates(t, 'signingDate' in answers ? answers.signingDate : readProfile().signingDate);
  }
  function withSignCounty(t) {
    /* a document that doesn't ask where it's signed (the codicil) uses the signing county given on the others, then its own county */
    var c = BLANK ? '' : ('signingCounty' in answers ? clean(answers.signingCounty) : (DATE_FILL_KINDS[kindKey] ? clean(readProfile().signingCounty || answers.county || '') : ''));
    if (!c || (kindKey === 'dpoa' && dpGov(answers) !== answers.state)) return t;
    var bare = c.replace(/\s+(county|parish)$/i, '');
    return t.replace(/^(@line\s+)(county|parish)(\s+of)?(:?\s*)_{4,}/gim, function (m, at, lab, of, sep) { return at + lab + (of || '') + sep + (/[A-Z]{3}/.test(lab) ? bare.toUpperCase() : bare); })
      .replace(/^(@line\s+Executed in )_{4,}(\s+(County|Parish)\b)/gim, function (m, at, rest) { return at + bare + rest; })
      /* the will's (and codicil's) own execution line, "I execute this Will on ___ in ___ County" (Greg, 28 Nov 2026) */
      .replace(/(I execute this (?:Will|Codicil) on [^\n]*? in )_{4,}(\s+(?:County|Parish)\b)/g, function (m, at, rest) { return at + bare + rest; })
      .replace(/(I execute this (?:Will|Codicil) on [^\n]*? in the City or County of )_{4,}/g, function (m, at) { return at + bare; });
  }
  function docTextRaw() {
    if (kindKey === 'dpoa') {
      var gs = dpGov(answers);
      if (!gs) return '@center Choose your state and your power of attorney will appear here.';
      var st = DP_CACHE[gs];
      if (!st) return '@center ' + (DP_FAIL[gs] ? 'We could not load the ' + gs + ' document. Please refresh the page.' : 'Loading the ' + gs + ' document...');
      return renderNodes(st.nodes, buildVars(answers, states, tpl.settings));
    }
    if (kindKey === 'hcd') {
      if (!answers.state) return '@center Choose your state and your health care directive will appear here.';
      var hst = HCD_CACHE[answers.state];
      if (!hst) return '@center ' + (HCD_FAIL[answers.state] ? 'We could not load the ' + answers.state + ' document. Please refresh the page.' : 'Loading the ' + answers.state + ' document...');
      return renderNodes(hst.nodes, buildVars(answers, states, tpl.settings));
    }
    if (kindKey === 'hipaa') {
      if (!answers.state) return '@center Choose your state and your HIPAA authorization will appear here.';
      var hpst = HIPAA_CACHE[answers.state];
      if (!hpst) return '@center ' + (HIPAA_FAIL[answers.state] ? 'We could not load the ' + answers.state + ' document. Please refresh the page.' : 'Loading the ' + answers.state + ' document...');
      return renderNodes(hpst.nodes, buildVars(answers, states, tpl.settings));
    }
    if (kindKey === 'affidavit') {
      var who = affiantList(answers);
      if (who.length > 1) return who.map(function (n) {
        var v = buildVars(answers, states, tpl.settings);
        v.affiant_name = n; v.affiants = [n];
        return renderNodes(tpl.nodes, v);
      }).join('\n\n@pagebreak\n\n');
    }
    return renderNodes(tpl.nodes, buildVars(answers, states, tpl.settings));
  }
  function blankPanel() {
    var opts = '<option value="">Choose a state</option>' + states.list.map(function (st) { return '<option' + (answers.state === st.name ? ' selected' : '') + '>' + esc(st.name) + '</option>'; }).join('');
    var docName = window.GVFlow ? window.GVFlow.baseLabel(kindKey) : KIND.file.replace(/-/g, ' ');
    return stepHead('Blank template: ' + esc(docName), 'This is the ' + esc(docName) + ' with nothing filled in yet. Words in [brackets] are filled in from your answers, and optional sections appear only when you choose them. Nothing you do on this page is saved.') +
      field('Show the template for', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>', 'Each state has its own version.') +
      '<div class="nav-row"><span></span><a class="btn btn-primary" href="' + esc(location.pathname.split('/').pop()) + (SPOUSE2 ? '?spouse=2' : '') + '">Start filling it in <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></a></div>';
  }
  function renderDoc() {
    /* a state Tovakin doesn't serve yet (js/plans.js GV_CLOSED_STATES): no document text for it, in the preview or the
       blank template -- just the one-sentence notice for that state */
    var stOff = states.map[answers.state];
    if (stOff && stOff.closed) { docEl.classList.remove('draft'); docEl.innerHTML = '<p style="text-align:center;margin:48px 16px">' + esc(stOff.note) + '</p>'; return; }
    docEl.innerHTML = (draft ? '<div class="wm-print" aria-hidden="true">' + esc(draftLabel) + '</div>' : '') + blocksToHtml(docBlocks());
    docEl.classList.toggle('draft', draft);
    lockPreview();
    if (draft) {
      var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='460' height='300'><text x='230' y='150' text-anchor='middle' transform='rotate(-28 230 150)' font-family='Arial,sans-serif' font-weight='700' font-size='24' fill='%23583785' fill-opacity='0.24'>" + esc(draftLabel) + "</text></svg>";
      docEl.style.setProperty('--wm', 'url("data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, '%27') + '")');
    }
  }
  /* UNPAID PREVIEW: the opening of the document stays readable. After that, every heading and every paragraph
     built from the person's own answers stays readable too, so they can check what their answers say; only the
     standard wording that doesn't change from person to person is blurred. The preview can't be selected,
     copied, dragged or printed. Everything is clear once paid. Not on the blank template, which is generic text. */
  var PV_CLEAR = 12;
  var STRICT_BLUR = { finalwishes: 1 };
  /* Important Contacts is nothing but the person's own entries, so "answers stay readable" would leave all of it
     readable before payment (Greg, 10 Oct 2026): after the opening lines, the entries themselves are blurred too */
  var ALL_BLUR = { contacts: 1 };
  function lockPreview() {
    var locked = !BLANK && !paidUp();
    docEl.classList.toggle('pv-locked', locked);
    /* the heading says what the person is looking at: a preview before payment, the document itself after */
    var ph = document.querySelector('.preview-head h2');
    if (ph && !BLANK) {
      if (!ph.getAttribute('data-doc')) ph.setAttribute('data-doc', ph.textContent.replace(/^Your\s+/i, '').replace(/,\s*taking shape\s*$/i, ''));
      var what = ph.getAttribute('data-doc');
      ph.textContent = locked ? 'A preview of your ' + what : 'Your ' + what;
    }
    if (!locked || !window.GV_PREVIEW_BLUR) return;
    var blocks = Array.prototype.filter.call(docEl.children, function (el) { return !el.classList.contains('wm-print') && !el.classList.contains('cover') && !el.classList.contains('toc') && !el.classList.contains('front-end'); });
    /* the readable opening: up to 12 blocks, but only about the first tenth of a short document (at least the
       title), so a short one like Schedule A isn't left entirely readable */
    var open = Math.min(PV_CLEAR, Math.max(3, Math.round(blocks.length * 0.1)));
    if (blocks.length <= open) return;
    /* stays readable: headings; anything holding the person's own answers; and whole paragraphs an answer
       switched on. Signature, date, witness and notary lines (blank lines to fill in) and one-line labels are
       standard form wording, even when a state rule puts them there, so they stay blurred. */
    function formLine(el) { return /_{4}/.test(el.textContent) || el.classList.contains('ln') || el.classList.contains('c') || el.classList.contains('sig') || el.classList.contains('row2'); }
    function mine(el) {
      if (/^H[1-6]$/.test(el.tagName) || el.classList.contains('subh')) return true;
      /* stricter for documents made mostly of the person's own wishes (Final Wishes, 9 Oct 2026): the wording around
         the answers is blurred too, and only the answers themselves stay sharp (css: .pv-blur .fill) */
      if (STRICT_BLUR[kindKey] || ALL_BLUR[kindKey]) return false;
      if (el.querySelector('.fill')) return true;
      return el.hasAttribute('data-ans') && !formLine(el) && el.textContent.trim().length > 40;
    }
    blocks.forEach(function (el, i) { if (i >= open && !mine(el)) { el.classList.add('pv-blur'); if (ALL_BLUR[kindKey]) el.classList.add('pv-all'); } });
    var note = document.createElement('div');
    note.className = 'pv-note';
    note.innerHTML = ALL_BLUR[kindKey] ? '<strong>The rest of your list is blurred until checkout.</strong> Pay once to read and download it. <a href="' + esc(blankHref()) + '" target="_blank" rel="noopener">See the blank template</a>.' : '<strong>Standard wording is blurred until checkout.</strong> Every heading, and every part written from your answers, stays readable so you can check it. Pay once to read, download and print the full text. <a href="' + esc(blankHref()) + '" target="_blank" rel="noopener">Read every word in the blank template</a>.';
    docEl.insertBefore(note, blocks[open]);
  }
  ['copy', 'cut', 'contextmenu', 'selectstart', 'dragstart'].forEach(function (ev) {
    docEl.addEventListener(ev, function (e) { if (docEl.classList.contains('pv-locked')) e.preventDefault(); });
  });
  var timer = null;
  /* The preview redraws after a short pause in typing, not on every key: a long document (the joint trust
     is about 480 blocks) is slow to redraw on a phone, and typing lagged. On a phone, while the Questions tab
     is showing, the hidden preview isn't redrawn at all -- it catches up when the preview tab is opened. */
  var previewStale = false;
  function previewHidden() {
    var tabs = document.querySelector('.pane-tabs');
    return !!tabs && getComputedStyle(tabs).display !== 'none' && layout.getAttribute('data-pane') !== 'p';
  }
  function schedulePreview() {
    clearTimeout(timer);
    if (previewHidden()) { previewStale = true; return; }
    timer = setTimeout(function () { previewStale = false; renderDoc(); }, 250);
  }

  /* the joint trust has two Trustmakers instead of one answers.name, and the Certification of
     Trust is named for the trust itself rather than a person -- handle both for the printed
     footer and the export filename/footer below */
  /* "The Sample Living Trust" -> "The Sample Living Trust Agreement"; no name yet -> the generic title */
  function trustFooter(n) {
    n = clean(n);
    if (!n || n === 'Testator' || n === 'Principal') return 'Revocable Living Trust Agreement';
    return /\bagreement$/i.test(n) ? n : n + ' Agreement';
  }
  function footerName() {
    /* a trust's footer names the document itself: "The Sample Living Trust Agreement" */
    if (KIND.key === 'trust' || KIND.key === 'trustjoint') return capThe(clean(answers.trustName)).replace(/["\\]/g, '');
    if (KIND.key === 'cert') return capThe(clean(answers.trustName)).replace(/["\\]/g, '');
    if (KIND.key === 'affidavit') return affiantList(answers).join(' and ').replace(/["\\]/g, '');
    if (KIND.key === 'assignment' || KIND.key === 'schedulea') return capThe(clean(answers.trustName)).replace(/["\\]/g, '');
    if (KIND.key === 'todd') return [clean(answers.name), answers.owners === 'TWO' ? clean(answers.name2) : ''].filter(Boolean).join(' and ').replace(/["\\]/g, '');
    return clean(answers.name).replace(/["\\]/g, '');
  }

  /* running footer on every printed page: "Last Will and Testament of NAME - Page 3 of 14" */
  function setFooter() {
    var n = footerName() || 'Testator';
    var el = document.getElementById('will-footer-css');
    if (!el) { el = document.createElement('style'); el.id = 'will-footer-css'; document.head.appendChild(el); }
    el.textContent = '@page{@bottom-center{content:"' + KIND.footer(n) + ' \u2014 Page " counter(page) " of " counter(pages);font:9pt "Times New Roman",Times,serif;color:#555}}';
  }
  window.addEventListener('beforeprint', setFooter);

  /* ---------- small html builders ---------- */
  function val(x) { return esc(x == null ? '' : x); }
  /* the signing date is never required (Greg, 10 Oct 2026): left blank, a blank line prints wherever the date goes */
  function signDateField(more) {
    return field('Signing date <em>(not required)</em>', '<input class="input" type="date" data-k="signingDate" value="' + val(answers.signingDate) + '">',
      '<strong>Not required.</strong> If you don\u2019t know the date yet, leave it blank. A blank line prints everywhere the date goes, and you write the date in by hand when you sign. You can also come back and add it before you print.' + (more ? ' ' + more : ''));
  }
  function field(label, html, hint, extra) {
    return '<div class="f' + (extra ? ' ' + extra : '') + '"><label>' + label + '</label>' + html + (hint ? '<span class="hint">' + hint + '</span>' : '') + '</div>';
  }
  function text(k, ph, opts) {
    opts = opts || {};
    return '<input class="input" type="text" data-k="' + k + '" value="' + val(answers[k]) + '" placeholder="' + esc(ph || '') + '"' + (opts.auto ? ' autocomplete="' + opts.auto + '"' : ' autocomplete="off"') + '>';
  }
  function textarea(k, ph) {
    return '<textarea class="input" data-k="' + k + '" placeholder="' + esc(ph || '') + '" rows="3">' + val(answers[k]) + '</textarea>';
  }
  function pills(k, options, rerender) {
    return '<div class="pills" role="radiogroup">' + options.map(function (o) {
      return '<label class="pill"><input type="radio" name="' + k + '" value="' + o[0] + '" data-k="' + k + '"' + (rerender ? ' data-rerender' : '') + (answers[k] === o[0] ? ' checked' : '') + '><span>' + o[1] + '</span></label>';
    }).join('') + '</div>';
  }
  function cards(k, options) {
    return '<div class="needs">' + options.map(function (o) {
      return '<label class="need"><input type="radio" name="' + k + '" value="' + o[0] + '" data-k="' + k + '" data-rerender' + (answers[k] === o[0] ? ' checked' : '') + '><span><strong>' + o[1] + '</strong><span>' + o[2] + '</span></span></label>';
    }).join('') + '</div>';
  }
  function stepHead(title, sub) { return '<h2 class="q-title">' + title + '</h2>' + (sub ? '<p class="q-sub">' + sub + '</p>' : ''); }
  function rm(list, i, label, show) {
    return show ? '<button type="button" class="rm" data-remove="' + list + '" data-i="' + i + '" aria-label="Remove ' + label + '">&times;</button>' : '';
  }
  function fmtShare(n) { return String(Math.round(n * 100) / 100); }
  function equalShares(n) {
    var each = Math.floor(10000 / n), extra = 10000 - each * n, out = [];
    for (var i = 0; i < n; i++) out.push(fmtShare((each + (i < extra ? 1 : 0)) / 100));
    return out;
  }
  function applyPreset(mode) {
    var v = buildVars(answers, states, tpl.settings);
    if (mode === 'spouse') answers.beneficiaries = [{ name: v.spouse, share: '100', contingent: 'descendants', contName: '' }];
    else if (mode === 'children') {
      var sh = equalShares(v.children.length);
      answers.beneficiaries = v.children.map(function (c, i) { return { name: c.child, share: sh[i], contingent: 'descendants', contName: '' }; });
    } else if (mode === 'named' && !answers.beneficiaries.some(function (b) { return clean(b.name); })) answers.beneficiaries = [clone(ROWS_WILL.beneficiaries)];
  }

  /* ---------- the questions ---------- */
  var RENDER_WILL = {
    pets: function () { return petsScreen(); },
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('First, where do you live?', 'Your state\u2019s rules decide how a will must be signed.') +
        field('State', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        '<div class="checks">' +
        (ABOUT_OK ? '' : '<label class="check"><input type="checkbox" data-k="ageOk"' + (answers.ageOk ? ' checked' : '') + '><span>I am 18 or older.</span></label>' +
        '<label class="check"><input type="checkbox" data-k="freeOk"' + (answers.freeOk ? ' checked' : '') + '><span>I am making this will of my own free will.</span></label>') +
        '</div>';
    },
    about: function () {
      return stepHead('About you', 'Use your name as it appears on your ID.') +
        field('Your full legal name', text('name', 'For example, Maria Elena Alvarez', { auto: 'off' })) +
        field('County where you live', countySelect('county')) +
        signCountyField('This goes in the county line of the self-proving affidavit and notary section.') +
        signDateField() +   /* the signing date on the will and pour-over will too (Greg, 30 Nov 2026) */
        field('Are you married or in a registered domestic partnership?', pills('marital', [['unmarried', 'No'], ['married', 'Yes']], true)) +
        (answers.marital === 'married' ? field('Your spouse\u2019s or domestic partner\u2019s full legal name', text('spouse', '')) + revokeQ('will') : '');
    },
    children: function () {
      var rows = '';
      if (answers.hasChildren === 'yes') {
        rows = '<div class="rowset">' + answers.children.map(function (c, i) {
          return '<div class="rowitem"><input class="input" data-list="children" data-i="' + i + '" data-f="name" value="' + val(c.name) + '" placeholder="Child\u2019s full name" aria-label="Child ' + (i + 1) + ' name">' +
            (answers.marital === 'married' ? relSelect('children', i, c.rel, CHILD_REL_WILL) : '') +
            rm('children', i, 'child ' + (i + 1), answers.children.length > 1) + '</div>';
        }).join('') + '</div><button type="button" class="btn btn-secondary btn-sm" data-add="children">+ Add another child</button>';
        syncMinors(answers);
        rows += field('Are any of your children under 18?', pills('anyMinors', [['yes', 'Yes'], ['no', 'No']], true),
          'If so, the next steps ask who would look after them.');
        var own = [];
        answers.children.forEach(function (c, i) { if (c.rel !== 'spouse' && (clean(c.name) || answers.children.length > 1)) own.push(i); });
        if (answers.anyMinors === 'yes' && own.length > 1) {
          rows += field('Which ones are under 18?', '<div class="checks">' + own.map(function (i) {
            var c = answers.children[i];
            return '<label class="check"><input type="checkbox" data-list="children" data-i="' + i + '" data-f="minor" data-rerender' + (c.minor ? ' checked' : '') + '><span>' + (clean(c.name) ? esc(clean(c.name)) : 'Child ' + (i + 1)) + '</span></label>';
          }).join('') + '</div>');
        }
      }
      return stepHead('Do you have children?', 'Include adopted children. Stepchildren are not included unless you name them later.') +
        pills('hasChildren', [['yes', 'Yes'], ['no', 'No']], true) + rows +
        /* Louisiana forced heirship (La. Civ. Code art. 1493): the will gives forced heirs their share, but the family
           should know, and a Louisiana lawyer can plan around it */
        (answers.state === 'Louisiana' && answers.hasChildren === 'yes'
          ? '<p class="hint">Louisiana: a child who is 23 or younger, or who is permanently unable to care for themselves or manage their property, is a \u201cforced heir\u201d entitled by law to a share of your estate. Your will gives any forced heir that share and reduces the other gifts to make room. If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.</p>'
          : '');
    },
    guardian: function () { return guardianScreen('altGuardian'); },
    propfid: function () {
      return stepHead('If a child under 18 inherits from your will, who should manage it?', 'A child can\u2019t manage money or property on their own. You can choose someone to manage what your child receives under this will, or skip this.') +
        pills('propFid', [['yes', 'Yes, choose someone'], ['no', 'No, skip this']], true) +
        (answers.propFid === 'yes' ? field('Who should manage it?', text('propFidName', '')) + field('A backup <em>(optional)</em>', text('propAlt1', '')) : '');
    },
    executor: function () {
      var plan = planOf(answers);
      var h = stepHead('Who should carry out your will?', 'This person pays your debts, handles the paperwork, and gives your property to the people you name. Your will calls this person your Personal Representative. Some states call it an executor.') + coupleRoleNote('Personal Representative') +
        planPicker('personal representative', false);
      if (!plan) return h;
      applyPlan(answers, plan, 'co');
      return h + prFields(plan);
    },
    gifts: function () {
      var rows = '';
      if (answers.wantsGifts === 'yes') {
        rows = '<div class="rowset">' + answers.gifts.map(function (g, i) {
          return '<div class="rowitem stack"><input class="input" data-list="gifts" data-i="' + i + '" data-f="item" value="' + val(g.item) + '" placeholder="What (for example, my grandmother\u2019s ring)" aria-label="Gift ' + (i + 1) + ' item">' +
            giftToSelect('gifts', i, g.to) +
            '<input class="input" data-list="gifts" data-i="' + i + '" data-f="recipient" value="' + val(g.recipient) + '" placeholder="' + esc(giftToPh(g.to)) + '" aria-label="Gift ' + (i + 1) + ' recipient">' +
            rm('gifts', i, 'gift ' + (i + 1), answers.gifts.length > 1) + '</div>';
        }).join('') + '</div><button type="button" class="btn btn-secondary btn-sm" data-add="gifts">+ Add another gift</button>';
      }
      return stepHead('Is there anything you want a specific person to have?', 'For example, jewelry, a car, or a sum of money. You can skip this. Everything else is covered next.') +
        pills('wantsGifts', [['yes', 'Yes, add a gift'], ['no', 'No, skip this']], true) + rows +
        (answers.wantsGifts === 'yes' ? '<p class="hint"><strong>A beneficiary with special needs?</strong> Someone who receives needs-based government benefits (such as SSI or Medicaid) may lose them by receiving a share outright. If a special needs (supplemental needs) trust already exists for that person, you can name that trust instead of the person, for example “The Trustee of the Jane Doe Supplemental Needs Trust dated March 1, 2020.” If you name an existing special needs trust, your document adds a backup: if that trust no longer exists when the gift is made, the share is held for the same person in a supplemental needs trust instead of being paid to them outright. The existing special needs trust stays a separate document: it isn\u2019t part of your Tovakin package, and nothing in it is changed. Otherwise, this document does not create a special needs trust. If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.</p>' : '') +
        (answers.wantsGifts === 'yes' ? '<p class="hint"><strong>Firearms.</strong> Leaving firearms to someone is subject to federal and state law. Items regulated under the federal National Firearms Act (such as suppressors and short-barreled rifles) have special transfer rules, and some people hold them in a separate firearms trust. Rules on transferring other firearms differ from state to state. If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.</p>' : '');
    },
    residuary: function () {
      var a = answers, v = buildVars(a, states, tpl.settings), opts = [];
      if (v.has_spouse) opts.push(['spouse', 'All to my spouse', 'Everything goes to ' + (v.spouse || 'your spouse') + '.']);
      if (v.has_children) opts.push(['children', 'Equally to my children', 'Each child receives the same share.']);
      opts.push(['named', 'To specific people or organizations', 'You choose who receives it and what share each gets.']);
      if (a.residuary && !opts.some(function (o) { return o[0] === a.residuary; })) a.residuary = '';
      /* only one possible choice (no spouse, no children): don't make them click it -- go straight to naming people */
      var onlyNamed = opts.length === 1;
      if (onlyNamed) a.residuary = 'named';
      var table = '';
      if (a.residuary) {
        var total = a.beneficiaries.reduce(function (t, b) { return t + (parseFloat(b.share) || 0); }, 0);
        var multi = a.beneficiaries.filter(function (b) { return clean(b.name); }).length > 1;
        table = '<div class="bens">' + a.beneficiaries.map(function (b, i) {
          if (!b.type && clean(b.name)) b.type = resType(b);
          var ty = b.type || '', snt = ty === 'SNT', tr = snt || ty === 'TRUST', ch = ty === 'CHARITY';
          if (tr && (!b.contingent || b.contingent === 'descendants' || b.contingent === 'charityrule')) b.contingent = multi ? 'others' : 'named';
          if (ch && (!b.contingent || b.contingent === 'descendants')) b.contingent = 'charityrule';
          if (!ch && b.contingent === 'charityrule') b.contingent = 'descendants';
          var c = b.contingent || 'descendants';
          var sel = '<select class="input" data-list="beneficiaries" data-i="' + i + '" data-f="contingent" data-rerender aria-label="If ' + val(b.name || 'this person') + ' does not survive me">' +
            (ch ? '<option value="charityrule"' + (c === 'charityrule' ? ' selected' : '') + '>Its successor, or a similar charity</option>' : '') +
            (tr || ch ? '' : '<option value="descendants"' + (c === 'descendants' ? ' selected' : '') + '>Their descendants take their share</option>') +
            '<option value="named"' + (c === 'named' ? ' selected' : '') + '>A person I name takes it</option>' +
            '<option value="charity"' + (c === 'charity' ? ' selected' : '') + '>A charity I name takes it</option>' +
            '<option value="others"' + (c === 'others' ? ' selected' : '') + (multi ? '' : ' disabled') + '>The others on this list share it</option></select>';
          return '<div class="ben">' + resTypeSelect('beneficiaries', b, i) + '<div class="rowitem"><input class="input" data-list="beneficiaries" data-i="' + i + '" data-f="name" value="' + val(b.name) + '" placeholder="' + esc(RES_PH[ty] || 'Person or organization') + '" aria-label="Beneficiary ' + (i + 1) + '">' +
            '<span class="pct"><input class="input" inputmode="decimal" data-list="beneficiaries" data-i="' + i + '" data-f="share" value="' + val(b.share) + '" placeholder="50" aria-label="Share ' + (i + 1) + ' percent"><b>%</b></span>' +
            rm('beneficiaries', i, 'beneficiary ' + (i + 1), a.beneficiaries.length > 1) + '</div>' + resExtra('beneficiaries', b, i) +
            (snt ? '<div class="cont">' :
            '<div class="cont"><span class="cont-l">' + (tr ? 'If this trust no longer exists at my death' : ch ? 'If this charity no longer exists at my death' : 'If they do not survive me') + '</span>' + sel) +
            (!snt && (c === 'named' || c === 'charity') ? '<input class="input" data-list="beneficiaries" data-i="' + i + '" data-f="contName" value="' + val(b.contName) + '" placeholder="' + (c === 'charity' ? 'Name of the charity' : 'Name of the person') + '" aria-label="Contingent beneficiary ' + (i + 1) + '">' : '') +
            '</div></div>';
        }).join('') + '</div><button type="button" class="btn btn-secondary btn-sm" data-add="beneficiaries">+ Add another</button>' +
          '<p class="hint" id="pct-total">Shares add up to ' + fmtShare(total) + '%. They need to add up to 100%.</p>' +
          '<p class="hint"><strong>Leaving a share to a charity?</strong> If the charity has merged or changed its name, its share goes to the organization that carries on its work. If it no longer exists, your personal representative gives the share to a charity with a similar purpose. To send it somewhere else instead, choose a person, another charity, or the others on this list.</p>';
      }
      /* Washington: information about community property agreements for will customers */
      var cpa = answers.state === 'Washington' ? '<p class="hint"><strong>Washington community property agreements.</strong> Washington law (RCW 26.16.120) lets spouses and registered domestic partners sign a separate agreement about their community property that can take effect when one of them dies. Property that passes under such an agreement does not pass under the will. Tovakin does not prepare these agreements. <a href="learn.html#washington-community-property-agreements" target="_blank" rel="noopener">Read about community property agreements</a></p>' : '';
      if (onlyNamed) return stepHead('Who gets everything else?', 'This covers your home, money, and belongings, after any special gifts. Name each person or organization and the share each receives.') + table + cpa;
      return stepHead('Who gets everything else?', 'This covers your home, money, and belongings, after any special gifts. Start with a choice below, then adjust it.') +
        cards('residuary', opts) + table + cpa;
    },
    review: function () {
      var v = buildVars(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      var bens = v.beneficiaries.map(function (b) { return esc(b.beneficiary) + ' (' + esc(b.share) + '%)'; }).join(', ');
      var pr = (v.pr_co ? 'Together' + (v.pr_separate ? ' (each may act alone)' : '') + ': ' + esc(v.co_prs.map(function (x) { return x.co_pr; }).join(', ')) : esc(v.executor)) + (v.has_successors ? '<br>Backup(s): ' + esc(v.successors.map(function (x) { return x.successor; }).join(', ')) : '');
      return stepHead('Your will is ready to review', 'Read every word. Then download the PDF, print it, and follow your signing steps.') +
        '<div class="sum">' +
        row('Lives in', esc([v.county ? v.county + ' County' : '', v.state].filter(Boolean).join(', ')), 'start') +
        row('Name', esc(v.name) + (v.has_spouse ? ', married to ' + esc(v.spouse) : ''), 'about') +
        row('Children', v.has_children ? esc(v.children.map(function (c) { return c.child; }).join(', ')) : 'None', 'children') +
        (v.has_minor_children ? row('Guardian', v.guardian_nominations.map(function (g) { return (v.guardian_nominations.length > 1 ? esc(g.applies_to) + ': ' : '') + esc(g.guardian); }).join('; '), 'guardian') : '') +
        (v.has_minor_children ? row('Manages a minor\u2019s property', v.prop_fid_yes ? esc(v.prop_fid) : 'Not chosen', 'propfid') : '') +
        row('Personal representative', pr, 'executor') +
        row('Special gifts', v.has_gifts ? v.gifts.length + (v.gifts.length === 1 ? ' gift' : ' gifts') : 'None', 'gifts') +
        row('Everything else', bens, 'residuary') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your will</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };

  /* ---------- checks before moving on ---------- */
  function validateWill(id) {
    var a = answers, e = [], st = states.map[a.state];
    if (id === 'start') {
      if (!st) e.push('Choose your state.');
      else if (!st.supported) e.push(st.note || 'We can\u2019t offer a will in that state yet.');
      if (!a.ageOk) e.push('Confirm that you are 18 or older.');
      if (!a.freeOk) e.push('Confirm that you are making this will of your own free will.');
    } else if (id === 'about') {
      if (clean(a.name).length < 2) e.push('Enter your full legal name.');
      if (!clean(a.county)) e.push('Enter your county.');
      if (!clean(a.signingCounty)) e.push('Choose the county where you’ll sign.');
      if (!a.marital) e.push('Tell us whether you are married or in a registered domestic partnership.');
      if (a.marital === 'married' && !clean(a.spouse)) e.push('Enter your spouse\u2019s or domestic partner\u2019s name.');
    } else if (id === 'children') {
      if (!a.hasChildren) e.push('Tell us whether you have children.');
      if (a.hasChildren === 'yes' && !a.children.some(function (c) { return clean(c.name); })) e.push('Enter at least one child\u2019s name.');
      if (a.hasChildren === 'yes' && a.marital === 'married' && a.children.some(function (c) { return clean(c.name) && !c.rel; })) e.push('For each child, choose whose child they are.');
      if (a.hasChildren === 'yes') {
        syncMinors(a);
        if (!a.anyMinors) e.push('Tell us whether any of your children are under 18.');
        else if (a.anyMinors === 'yes' && !a.children.some(function (c) { return clean(c.name) && c.rel !== 'spouse' && c.minor; })) e.push('Tick each of your children who is under 18.');
      }
    } else if (id === 'guardian') {
      guardianErrors(a, e);
    } else if (id === 'propfid') {
      propFidErrors(a, e);
    } else if (id === 'executor') {
      if (planOf(a) !== 'trust' && !clean(a.executor)) e.push('Enter the name of your personal representative.');
      anotherErrors(a, e, 'personal representative', true, (a.successors || []).some(function (x) { return clean(x.name); }), (a.coPRs || []).filter(function (x) { return clean(x.name); }).length);
    } else if (id === 'gifts') {
      if (!a.wantsGifts) e.push('Choose whether to add a special gift.');
      if (a.wantsGifts === 'yes') {
        var rows = a.gifts.filter(function (g) { return clean(g.item) || clean(g.recipient); });
        if (!rows.length) e.push('Add a gift, or choose \u201cNo, skip this.\u201d');
        if (rows.some(function (g) { return !clean(g.item) || !clean(g.recipient); })) e.push('Each gift needs both what it is and who receives it.');
        if (giftTypeMissing(rows)) e.push(GIFT_TO_ERR);
      }
    } else if (id === 'pets') {
      petsErrors(a, e);
    } else if (id === 'residuary') {
      if (!a.residuary) e.push('Choose who gets everything else.');
      else {
        var bs = a.beneficiaries.filter(function (b) { return clean(b.name) || clean(b.share); });
        var tot = bs.reduce(function (t, b) { return t + (parseFloat(b.share) || 0); }, 0);
        if (!bs.length) e.push('Add at least one person or organization.');
        else if (bs.some(function (b) { return !clean(b.name) || !(parseFloat(b.share) > 0); })) e.push('Each one needs a name and a share.');
        else if (Math.abs(tot - 100) > 0.05) e.push('The shares add up to ' + fmtShare(tot) + '%. They must add up to 100%.');
        if (bs.some(function (b) { return resType(b) !== 'SNT' && (b.contingent === 'named' || b.contingent === 'charity') && !clean(b.contName); })) e.push('Enter who takes the share when someone does not survive you.');
        residuaryChecks(a, e, bs);
        if (bs.length === 1 && bs[0].contingent === 'others' && !isSntName(bs[0].name)) e.push('There are no others on the list to share it. Choose a different option.');
      }
    }
    return e;
  }

  /* ================= POUR-OVER WILL (for use with a trust) ================= */
  var EMPTY_PO = {
    state: '', ageOk: false, freeOk: false, trustOk: false,
    name: '', county: '', signingCounty: '', signingDate: '', marital: '', spouse: '', revokeSpouse: '',
    hasChildren: '', children: [{ name: '', minor: false }],
    trustName: '', trustDate: '', jointTrust: '', otherTrustmaker: '',
    prMode: 'successive', executor: '', successors: [{ name: '' }], coPRs: [{ name: '' }, { name: '' }],
    guardianMode: 'same', guardian: '', gAlt1: '', gAlt2: '', eachGuardian: {},
    propFid: '', propFidName: '', propAlt1: ''
  };
  var ROWS_PO = { children: { name: '', minor: false }, successors: { name: '' }, coPRs: { name: '' } };
  /* ANOTHER PERSON (will, pour-over will, trusts): the same pattern as the agent screens -- the first
     person's name, then "Do you want to name another ...?" Yes/No, and only after Yes, how that person
     serves (a backup, or alongside the first). wantsBackups = yes/no, otherRole = backup/co. */
  /* successor trustees (single and joint trust): the first successor trustee is always successors[0];
     "another" is a backup (successors[1..], one at a time) or a Co-Trustee (cotrustees, serving together
     with the first). */
  function trusteeFields() {
    var a = answers;
    if (!a.successors.length) a.successors = [{ name: '' }];
    /* answers saved before this screen changed: the Co-Trustees were all in cotrustees */
    if (a.trusteeMode === 'COTRUSTEES' && !clean(a.successors[0].name) && (a.cotrustees || []).some(function (x) { return clean(x.name); })) { a.successors[0].name = clean(a.cotrustees[0].name); a.cotrustees = a.cotrustees.slice(1); }
    var plan = planOf(a);
    if (plan === 'trust') plan = '';
    /* joint trust: the Trustmakers already serve, and the survivor serves alone, so this only picks who comes after both */
    var h = KIND.key === 'trustjoint'
      ? planPicker('successor trustee', false, 'Who should take over after both of you?', 'Backups step in only if the person before them can’t serve, in the order you list them. None of them serves while either of you can.')
      : planPicker('successor trustee', false);
    if (!plan) return h;
    applyPlan(a, plan, 'co');
    h += field(isCoPlan(plan) ? 'First successor co-trustee’s full name' : 'Successor trustee’s full name', '<input class="input" data-list="successors" data-i="0" data-f="name" value="' + val(a.successors[0].name) + '" placeholder="Full legal name" autocomplete="off" aria-label="Successor trustee">');
    if (plan === 'one') { a.trusteeMode = 'SUCCESSIVE'; return h; }
    if (plan === 'backups') {
      a.trusteeMode = 'SUCCESSIVE';
      if (a.successors.length < 2) a.successors.push({ name: '' });
      h += field('Backup successor trustee(s), in order', extraRows('successors', 1, 'Backup') + addBtn('successors', '+ Add another backup'), 'If your first choice can’t serve, the first backup takes over, then the next.');
    } else {
      a.trusteeMode = 'COTRUSTEES';
      if (!a.cotrustees.length) a.cotrustees = [{ name: '' }];
      h += field('Other Co-Trustee(s)', nameRows('cotrustees', 'Co-Trustee', 1) + addBtn('cotrustees', '+ Add another'));
      if (a.successors.length < 2) a.successors.push({ name: '' });
      h += field('Backups <em>(optional)</em>', extraRows('successors', 1, 'Backup') + addBtn('successors', '+ Add another backup'), 'Backups step in only if none of the Co-Trustees can serve, in the order you list them.');
    }
    return h;
  }
  function trusteeVars(a, v) {
    var first = clean(((a.successors || [])[0] || {}).name);
    if (a.wantsBackups === 'no') { v.trustee_mode = 'SUCCESSIVE'; v.is_cotrustees = false; v.successors = first ? [{ successor: first }] : []; }
    if (v.is_cotrustees && first && !v.cotrustees.some(function (x) { return x.cotrustee === first; })) v.cotrustees.unshift({ cotrustee: first });
    /* Co-Trustees can have backups too: the names after the first successor trustee */
    v.backup_trustees = v.is_cotrustees ? (a.successors || []).slice(1).map(function (x) { return { backup_trustee: clean(x.name) }; }).filter(function (x) { return x.backup_trustee; }) : [];
    v.has_backup_trustees = v.backup_trustees.length > 0;
    /* one name reads "the following person shall serve as Successor Trustee", not "Trustees ... one at a time" */
    v.one_successor = v.successors.length === 1;
    v.one_backup_trustee = v.backup_trustees.length === 1;
    v.cotrustee_separate = !!v.is_cotrustees && planOf(a) === 'separate';
  }
  function extraRows(list, from, ph) {
    var rows = '';
    for (var i = from; i < answers[list].length; i++) {
      rows += '<div class="rowitem"><input class="input" data-list="' + list + '" data-i="' + i + '" data-f="name" value="' + val(answers[list][i].name) + '" placeholder="' + ph + ' ' + (i - from + 1) + ' full name" aria-label="' + ph + ' ' + (i - from + 1) + '">' +
        rm(list, i, ph.toLowerCase() + ' ' + (i - from + 1), answers[list].length > from + 1) + '</div>';
    }
    return '<div class="rowset">' + rows + '</div>';
  }
  /* WHO SERVES (19 Oct 2026, Greg): one dropdown on every "who acts for you" screen -- the agent (power of
     attorney, health care directive), the personal representative (will, pour-over will) and the successor
     trustee (living trust, joint trust):
       one       one person
       backups   one person, with backups who serve in order
       separate  two or more serving at the same time, any one of whom may act alone
       together  two or more serving at the same time, who must act together
       trust     the same people, the same way, as the successor trustee(s) of the trust written here
     Saved as peoplePlan. It sets the older answers the screens and documents already read (wantsBackups,
     otherRole, coSeparate), and planOf works the plan out from those older answers for anything saved before the
     dropdown. "Same as my trust" reads the trust's saved facts each time the document is built, so a later change
     to the trust carries over -- except in the health care directive, which copies the names in once, because
     each health care agent there also has a phone number. */
  function planOf(a) {
    if (a.peoplePlan) return a.peoplePlan;
    if (a.wantsBackups === 'no') return 'one';
    if (a.wantsBackups !== 'yes') return '';
    var r = a.otherRole || (a.agentMode === 'separate' || a.agentMode === 'together' ? a.agentMode : '') || (a.prMode === 'co' || a.trusteeMode === 'COTRUSTEES' ? 'co' : '');
    if (r === 'backup') return 'backups';
    if (r === 'separate' || r === 'together') return r;
    if (r === 'co') return a.coSeparate ? 'separate' : 'together';
    return '';
  }
  /* the older answers a plan stands for. coStyle 'co' = will, pour-over will and trusts (otherRole co, plus
     coSeparate); 'agent' = power of attorney and health care directive (otherRole separate or together) */
  function applyPlan(a, plan, coStyle) {
    if (plan === 'one') { a.wantsBackups = 'no'; a.otherRole = ''; return; }
    if (plan === 'backups') { a.wantsBackups = 'yes'; a.otherRole = 'backup'; return; }
    if (plan === 'separate' || plan === 'together') {
      a.wantsBackups = 'yes';
      if (coStyle === 'agent') a.otherRole = plan;
      else { a.otherRole = 'co'; a.coSeparate = plan === 'separate'; }
    }
  }
  function isCoPlan(plan) { return plan === 'separate' || plan === 'together'; }
  /* the trust's successor trustees, as saved with its facts: first, others (serving at the same time), backups */
  function trustPeopleFrom(a) {
    var first = clean(((a.successors || [])[0] || {}).name);
    if (!first) return null;
    var plan = planOf(a), later = (a.successors || []).slice(1).map(function (x) { return clean(x.name); }).filter(Boolean);
    if (isCoPlan(plan)) return { plan: plan, first: first, others: (a.cotrustees || []).map(function (x) { return clean(x.name); }).filter(Boolean), backups: later };
    if (plan === 'backups' && later.length) return { plan: 'backups', first: first, others: [], backups: later };
    return { plan: 'one', first: first, others: [], backups: [] };
  }
  function trustPeople() { var f = readTrustFacts(); return f && f.people && f.people.first ? f.people : null; }
  function trustPeopleText(p) {
    var all = [p.first].concat(p.others || []);
    var t = all.length > 1 ? all.slice(0, -1).join(', ') + ' and ' + all[all.length - 1] + (p.plan === 'separate' ? ', either may act alone' : ', acting together') : all[0];
    return t + ((p.backups || []).length ? ', then ' + p.backups.join(', then ') : '');
  }
  /* a copy of the answers with the trust's people in place of this document's own */
  function withTrustPeople(a, coStyle) {
    var p = trustPeople(); if (!p) return a;
    var b = clone(a), rows = function (names) { return names.map(function (n) { return { name: n }; }); };
    if (coStyle === 'agent') { b.agent = p.first; b.coAgents = rows(p.others); b.agentMode = isCoPlan(p.plan) ? p.plan : 'single'; }
    else { b.executor = p.first; b.coPRs = rows(p.others); b.prMode = isCoPlan(p.plan) ? 'co' : 'successive'; }
    b.successors = rows(p.backups);
    applyPlan(b, p.plan, coStyle);
    b.peoplePlan = p.plan;   /* the trust's own setup, so the document reads it like any other choice */
    return b;
  }
  /* the answers a document is built from, with the older mode fields set from the dropdown, so the document
     never depends on which screens were last shown */
  function withPlan(a, coStyle) {
    var plan = planOf(a);
    if (plan === 'trust') return withTrustPeople(a, coStyle);
    if (!plan) return a;
    var b = clone(a);
    applyPlan(b, plan, coStyle);
    if (coStyle === 'agent') b.agentMode = isCoPlan(plan) ? plan : 'single';
    else { b.prMode = isCoPlan(plan) ? 'co' : 'successive'; b.trusteeMode = isCoPlan(plan) ? 'COTRUSTEES' : 'SUCCESSIVE'; }
    return b;
  }
  function planPicker(noun, trustOk, ask, hint) {
    var a = answers, plan = planOf(a), p = trustOk ? trustPeople() : null;
    if (plan === 'trust' && !p) plan = '';
    var opts = [['', 'Choose one'], ['one', 'One person'], ['backups', 'One person, with backup(s)'],
      ['separate', 'Two or more people, any one can act alone'], ['together', 'Two or more people, who must act together']];
    if (p) opts.push(['trust', 'Same as my trust: ' + trustPeopleText(p)]);
    return field(ask || 'How do you want to name your ' + noun + '?', '<select class="input" data-k="peoplePlan" data-rerender autocomplete="off" aria-label="How do you want to name your ' + noun + '">' +
      opts.map(function (o) { return '<option value="' + o[0] + '"' + (plan === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>',
      hint || 'Backups step in only if the person before them can’t serve, in the order you list them.');
  }
  function trustNote(noun) {
    var p = trustPeople();
    return p ? '<p class="hint">Your ' + noun + ' will be the same as your trust’s successor trustee' + (p.others.length || p.backups.length ? 's' : '') + ': <strong>' + esc(trustPeopleText(p)) + '</strong>. If you change your trust, this changes too.</p>' : '';
  }
  /* the personal representative screen's names, after the dropdown (will and pour-over will) */
  function prFields(plan) {
    var a = answers;
    var h = field(isCoPlan(plan) ? 'First personal representative’s full name' : 'Personal representative’s full name', text('executor', ''));
    if (plan === 'one') { a.prMode = 'successive'; return h; }
    if (plan === 'backups') {
      a.prMode = 'successive';
      if (!a.successors.length) a.successors = [{ name: '' }];
      return h + field('Backup personal representative(s), in order', nameRows('successors', 'Backup', 1) + addBtn('successors', '+ Add another backup'), 'If your first choice can’t serve, the first backup takes over, then the next.');
    }
    a.prMode = 'co';
    if (!a.coPRs || !a.coPRs.length) a.coPRs = [{ name: '' }];
    if (!a.successors.length) a.successors = [{ name: '' }];
    return h + field('Other personal representative(s)', nameRows('coPRs', 'Personal representative', 1) + addBtn('coPRs', '+ Add another')) +
      field('Backups <em>(optional)</em>', nameRows('successors', 'Backup', 1) + addBtn('successors', '+ Add another backup'), 'Backups step in only if the people above can’t serve, in the order you list them.');
  }
  function anotherPerson(noun, coLabel) {
    var a = answers;
    var h = field('Do you want to name another ' + noun + '?', pills('wantsBackups', [['yes', 'Yes'], ['no', 'No']], true),
      coLabel ? 'Another ' + noun + ' can be a backup, or can serve alongside your first choice.' : 'Another ' + noun + ' serves only if your first choice can’t.');
    if (a.wantsBackups !== 'yes') return h;
    if (coLabel) h += field('How should the other ' + noun + ' serve?', pills('otherRole', [['backup', 'As a backup, only if my first choice can’t serve'], ['co', coLabel]], true));
    return h;
  }
  function anotherErrors(a, e, noun, hasCo, backups, coCount) {
    var plan = planOf(a);
    if (!plan) { e.push('Choose how you want to name your ' + noun + '.'); return; }
    if (plan === 'trust') { if (!trustPeople()) e.push('Your trust doesn’t name a successor trustee yet. Choose another option.'); return; }
    if (plan === 'backups' && !backups) e.push('Enter the backup ' + noun + '’s name, or choose “One person.”');
    if (isCoPlan(plan) && !coCount) e.push('Enter the other ' + noun + '’s name, or choose “One person.”');
  }
  var STEPS_PO = [
    { id: 'start', label: 'Where you live' },
    { id: 'about', label: 'About you' },
    { id: 'children', label: 'Children' },
    { id: 'trust', label: 'Your trust' },
    { id: 'executor', label: 'Personal representative' },
    { id: 'guardian', label: 'Guardian', show: hasMinor },
    { id: 'propfid', label: 'Property for a minor', show: hasMinor },
    { id: 'review', label: 'Review and sign' }
  ];
  /* a guardian can be named only for your OWN minor children, so a spouse's child (a stepchild) is left out */
  function minorsOf(a) {
    syncMinors(a);
    return (a.children || []).map(function (c, i) { return { child: clean(c.name), minor: !!c.minor, idx: i, rel: c.rel }; }).filter(function (c) { return c.child && c.minor && c.rel !== 'spouse'; });
  }
  /* WHOSE CHILD (married will / pour-over will): 'both' = ours, 'mine' = mine from a prior relationship,
     'spouse' = my spouse's or partner's from a prior relationship (my stepchild). Recorded so the will says
     plainly which children are the will-maker's own, and a stepchild is named as a stepchild. */
  var CHILD_REL_WILL = [['both', 'Ours (both of us)'], ['mine', 'Only mine (prior relationship)'], ['spouse', 'Only my spouse’s (prior relationship)']];
  var CHILD_REL_TRUST = [['both', 'Ours (both of us)'], ['mine', 'Only mine (prior relationship)'], ['spouse', 'Only my spouse\u2019s or partner\u2019s (prior relationship)']];
  function relSelect(list, i, current, opts) {
    return '<select class="input child-rel" data-list="' + list + '" data-i="' + i + '" data-f="rel" aria-label="Whose child is this?">' +
      '<option value="">Whose child?</option>' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (current === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>';
  }
  /* THE GUARDIAN QUESTION (will and pour-over will): one guardian with up to two backups, or, with two or more
     minor children, a different guardian (and one backup) for each child. firstAlt is the answer that holds the
     first backup: altGuardian in the will (where earlier answers saved it), gAlt1 in the pour-over will. */
  function guardianScreen(firstAlt) {
    var minors = minorsOf(answers), multi = minors.length > 1, each = multi && answers.guardianMode === 'each';
    var body;
    if (!each) {
      body = field('Guardian’s full name', text('guardian', '')) +
        field('A backup guardian <em>(optional)</em>', text(firstAlt, ''), 'Used if your first choice can’t serve.') +
        field('A second backup <em>(optional)</em>', text('gAlt2', ''), 'Used if neither of the first two can serve.');
    } else {
      body = minors.map(function (m) {
        var g = (answers.eachGuardian || {})[m.idx] || {};
        return '<div class="ben"><strong>' + esc(m.child) + '</strong>' +
          field('Guardian’s full name', '<input class="input" data-path="eachGuardian.' + m.idx + '.name" value="' + val(g.name) + '" autocomplete="off" aria-label="Guardian for ' + val(m.child) + '">') +
          field('A backup guardian <em>(optional)</em>', '<input class="input" data-path="eachGuardian.' + m.idx + '.alt1" value="' + val(g.alt1) + '" autocomplete="off" aria-label="Backup guardian for ' + val(m.child) + '">') + '</div>';
      }).join('');
    }
    return stepHead('Who should look after your children under 18?', 'This person would care for them if you couldn’t. A court still has the final say.') +
      (multi ? field('Should the same person look after all of them?', pills('guardianMode', [['same', 'Yes, the same person'], ['each', 'No, a different person for each child']], true)) : '') + body;
  }
  function guardianErrors(a, e) {
    var minors = minorsOf(a);
    if (a.guardianMode === 'each' && minors.length > 1) {
      if (minors.some(function (m) { return !clean(((a.eachGuardian || {})[m.idx] || {}).name); })) e.push('Enter a guardian for each child.');
    } else if (!clean(a.guardian)) e.push('Enter the name of the person who should be guardian.');
  }
  function propFidErrors(a, e) {
    if (!a.propFid) e.push('Choose whether to name someone to manage a minor’s property.');
    if (a.propFid === 'yes' && !clean(a.propFidName)) e.push('Enter the name of the person who should manage it.');
  }
  function willKids(a) {
    syncMinors(a);
    var married = a.marital === 'married';
    var all = (a.children || []).map(function (c) { return { name: clean(c.name), minor: !!c.minor, rel: married ? (c.rel || '') : 'both' }; }).filter(function (c) { return c.name; });
    return {
      own: all.filter(function (c) { return c.rel !== 'spouse'; }).map(function (c) { return { child: c.name + (c.rel === 'mine' ? ' (my child from a prior relationship)' : ''), minor: c.minor }; }),
      step: all.filter(function (c) { return c.rel === 'spouse'; }).map(function (c) { return { stepchild: c.name }; })
    };
  }
  function altList(names) {
    return names.map(clean).filter(Boolean).map(function (x) { return { alternate: x }; });
  }
  /* backup guardians, in order: the second backup serves only if the guardian AND the first backup can't */
  function guardianAlts(names) {
    var list = altList(names);
    return list.map(function (x, i) { return { alternate: x.alternate, second: i === 1, first_alt: i === 1 ? list[0].alternate : '' }; });
  }
  /* the guardian nominations (will and pour-over will): one guardian for every minor child, or one for each */
  function guardianNoms(a, minors, firstAlt, anyChild) {
    if (a.guardianMode === 'each' && minors.length > 1) {
      return minors.map(function (m) {
        var g = (a.eachGuardian || {})[m.idx] || {};
        return { applies_to: m.child, guardian: clean(g.name), alternates: guardianAlts([g.alt1]) };
      });
    }
    return [{ applies_to: minors.length === 1 ? minors[0].child : anyChild, guardian: clean(a.guardian), alternates: guardianAlts([firstAlt, a.gAlt2]) }];
  }
  function buildVarsPO(a, states, settings) {
    a = withPlan(a, 'co');
    var v = {}, st = states.map[a.state] || null;
    var wk = willKids(a), kids = wk.own.map(function (c) { return { child: c.child }; });
    var hasKids = a.hasChildren === 'yes' && kids.length > 0;
    v.stepchildren = a.hasChildren === 'yes' ? wk.step : []; v.has_stepchildren = v.stepchildren.length > 0;
    var minors = hasKids ? minorsOf(a) : [];
    v.name = clean(a.name); v.name_caps = v.name.toUpperCase();
    v.county = clean(a.county).replace(/\s+county$/i, '');
    v.state = st ? st.name : '';
    v.marital = a.marital || ''; v.unmarried = a.marital === 'unmarried'; v.married_or_dp = a.marital === 'married';
    v.spouse = clean(a.spouse); v.revoke_spouse = a.revokeSpouse !== 'no';
    v.children_answered = a.hasChildren === 'yes' || a.hasChildren === 'no';
    v.children_yes = hasKids; v.children = kids; v.minor_children_yes = minors.length > 0;
    v.trust_name = capThe(clean(a.trustName)); v.trust_date = longDate(a.trustDate);
    v.the_trust_name = theTrust(v.trust_name);
    v.trust_even_date = !BLANK && newTrustHere(a);
    v.joint_trust = a.jointTrust === 'yes'; v.other_trustmaker = clean(a.otherTrustmaker);
    v.pr_co = a.prMode === 'co'; v.pr_successive = !v.pr_co;
    v.executor = clean(a.executor);
    v.successors = (a.successors || []).map(function (x) { return { successor: clean(x.name) }; }).filter(function (x) { return x.successor; });
    v.co_prs = (a.coPRs || []).map(function (x) { return { co_pr: clean(x.name) }; }).filter(function (x) { return x.co_pr; });
    /* the first person named is always "executor"; together, they head the co-personal representative list */
    if (v.pr_co && v.executor && !v.co_prs.some(function (x) { return x.co_pr === v.executor; })) v.co_prs.unshift({ co_pr: v.executor });
    if (a.wantsBackups === 'no') { v.successors = []; v.pr_co = false; v.pr_successive = true; }
    v.pr_separate = v.pr_co && planOf(a) === 'separate';
    v.guardian_nominations = guardianNoms(a, minors, a.gAlt1, 'any Child of mine');
    v.prop_fid_yes = a.propFid === 'yes'; v.prop_fid = clean(a.propFidName);
    v.prop_alternates = [a.propAlt1].map(clean).filter(Boolean).map(function (x) { return { prop_alt: x }; });
    var days = parseInt(settings.survival_days, 10) || 30;
    v.survival_days = String(days);
    v.survival_words = (SURVIVAL[days] || String(days)) + ' (' + days + ')';
    v.survival_word = SURVIVAL[days] || String(days);
    var w = st ? st.witnesses : 2;
    v.witness_count = numWord(w); v.two_witnesses = w === 2;
    v.witness_slots = []; for (var i = 1; i <= w; i++) v.witness_slots.push({ n: i, n_word: capWord(i) });
    v.self_proving = st ? st.selfProving : false;
    v.state_note = st ? st.note : '';
    var sx = stateText[a.state] || null;
    v.cp_quasi = !!sx && sx.community === 'quasi'; v.cp_plain = !!sx && sx.community === 'plain'; v.homestead = !!sx && sx.community === 'homestead'; v.cp_marital = !!sx && sx.community === 'marital';
    v.is_louisiana = a.state === 'Louisiana';   /* Louisiana civil-law provisions: tutor, executor, independent administration, forced heirship */
    v.no_contest_yes = sx ? sx.no_contest !== 'no' : true;
    v.__tail = sx ? sx.tail : [];
    return v;
  }

  function addBtn(list, label) { return '<button type="button" class="btn btn-secondary btn-sm" data-add="' + list + '">' + label + '</button>'; }
  function nameRows(list, ph, min) {
    return '<div class="rowset">' + answers[list].map(function (s, i) {
      return '<div class="rowitem"><input class="input" data-list="' + list + '" data-i="' + i + '" data-f="name" value="' + val(s.name) + '" placeholder="' + ph + ' ' + (i + 1) + ' full name" aria-label="' + ph + ' ' + (i + 1) + '">' +
        rm(list, i, ph.toLowerCase() + ' ' + (i + 1), answers[list].length > min) + '</div>';
    }).join('') + '</div>';
  }
  var RENDER_PO = {
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('First, where do you live?', 'Your state’s rules decide how a will must be signed.') +
        field('State', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        '<div class="checks">' +
        (ABOUT_OK ? '' : '<label class="check"><input type="checkbox" data-k="ageOk"' + (answers.ageOk ? ' checked' : '') + '><span>I am 18 or older.</span></label>' +
        '<label class="check"><input type="checkbox" data-k="freeOk"' + (answers.freeOk ? ' checked' : '') + '><span>I am making this will of my own free will.</span></label>') +
        '<label class="check"><input type="checkbox" data-k="trustOk"' + (answers.trustOk ? ' checked' : '') + '><span>I have already created my living trust, or I will sign it at the same time as this will.</span></label>' +
        '</div>';
    },
    about: function () {
      return stepHead('About you', 'Use your name as it appears on your ID.') +
        field('Your full legal name', text('name', 'For example, Maria Elena Alvarez', { auto: 'off' })) +
        field('County where you live', countySelect('county')) +
        signCountyField('This goes in the county line of the self-proving affidavit and notary section.') +
        signDateField() +   /* the signing date on the will and pour-over will too (Greg, 30 Nov 2026) */
        field('Are you married or in a registered domestic partnership?', pills('marital', [['unmarried', 'No'], ['married', 'Yes']], true)) +
        (answers.marital === 'married'
          ? field('Your spouse’s or domestic partner’s full legal name', text('spouse', '')) +
            revokeQ('will')
          : '');
    },
    children: function () { return RENDER_WILL.children(); },
    trust: function () {
      return stepHead('Tell us about your trust', 'Your pour-over will sends anything left outside your trust into it. Copy these details from your signed trust document.') +
        field('Name of your trust', text('trustName', 'For example, The Alvarez Family Trust'), 'Type it exactly as it appears on your trust, starting with \u201cThe\u201d (for example, \u201cThe Alvarez Family Trust\u201d) if your trust\u2019s name begins that way.') +
        (newTrustHere(answers) ? '<p class="hint"><strong>Trust date:</strong> your trust is new, written here, so this will calls it a trust agreement \u201cof even date herewith\u201d, meaning signed the same day. No date is needed. Sign your trust first, then this will, on the same day.</p>'
          : handOrig(answers) ? HAND_DATE_NOTE : field('Date your trust was first signed', '<input class="input" type="date" data-k="trustDate" value="' + val(answers.trustDate) + '">', 'Use the original date, not the date of any later amendment.')) +
        field('Is it a joint trust, one that you and another person made together (for example, with your spouse)?', pills('jointTrust', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.jointTrust === 'yes' ? field('The other person’s full legal name', text('otherTrustmaker', '')) : '');
    },
    executor: function () {
      var a = answers;
      /* answers saved before this screen changed kept every co-personal representative in coPRs */
      if (a.prMode === 'co' && !clean(a.executor) && (a.coPRs || []).some(function (x) { return clean(x.name); })) { a.executor = clean(a.coPRs[0].name); a.coPRs = a.coPRs.slice(1); if (!a.coPRs.length) a.coPRs = [{ name: '' }]; }
      var plan = planOf(a);
      if (plan === 'trust' && !trustPeople()) plan = '';
      var h = stepHead('Who should carry out your will?', 'This person pays your debts and handles the paperwork for the property that isn’t in your trust. Your will calls this person your Personal Representative. Some states call it an executor.') + coupleRoleNote('Personal Representative') +
        planPicker('personal representative', true);
      if (!plan) return h;
      if (plan === 'trust') return h + trustNote('personal representative');
      applyPlan(a, plan, 'co');
      return h + prFields(plan);
    },
    guardian: function () { return guardianScreen('gAlt1'); },
    propfid: function () {
      return stepHead('If a child under 18 inherits directly, who should manage it?', 'Most of your property goes to your trust. But some can pass to a child directly, for example under the fallback rules in your will. You can choose someone to manage it for the child, or skip this.') +
        pills('propFid', [['yes', 'Yes, choose someone'], ['no', 'No, skip this']], true) +
        (answers.propFid === 'yes' ? field('Who should manage it?', text('propFidName', '')) + field('A backup <em>(optional)</em>', text('propAlt1', '')) : '');
    },
    review: function () {
      var v = buildVarsPO(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      var pr = v.pr_co ? 'Together' + (v.pr_separate ? ' (each may act alone)' : '') + ': ' + esc(v.co_prs.map(function (x) { return x.co_pr; }).join(', ')) : esc(v.executor);
      if (planOf(answers) === 'trust') pr = 'Same as your trust: ' + pr;
      if (v.successors.length) pr += '<br>Backup(s): ' + esc(v.successors.map(function (x) { return x.successor; }).join(', '));
      var guardians = v.guardian_nominations.map(function (g) { return (v.guardian_nominations.length > 1 ? esc(g.applies_to) + ': ' : '') + esc(g.guardian); }).join('; ');
      return stepHead('Your pour-over will is ready to review', 'Read every word. Then download the PDF, print it, and follow your signing steps.') +
        '<div class="sum">' +
        row('Lives in', esc([v.county ? v.county + ' County' : '', v.state].filter(Boolean).join(', ')), 'start') +
        row('Name', esc(v.name) + (v.married_or_dp ? ', with ' + esc(v.spouse) : ''), 'about') +
        row('Children', v.children_yes ? esc(v.children.map(function (c) { return c.child; }).join(', ')) : 'None', 'children') +
        row('Your trust', esc(v.trust_name) + (v.trust_even_date ? ', signed the same day as this will' : v.trust_date ? ', dated ' + esc(v.trust_date) : '') + (v.joint_trust ? ' (joint with ' + esc(v.other_trustmaker) + ')' : ''), 'trust') +
        row('Personal representative', pr, 'executor') +
        (v.minor_children_yes ? row('Guardian', guardians, 'guardian') : '') +
        (v.minor_children_yes ? row('Manages a minor’s property', v.prop_fid_yes ? esc(v.prop_fid) : 'Not chosen', 'propfid') : '') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your will</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validatePO(id) {
    var a = answers, e = [], st = states.map[a.state];
    if (id === 'start') {
      if (!st) e.push('Choose your state.');
      else if (!st.supported) e.push(st.note || 'We can’t offer a pour-over will in that state yet.');
      if (!a.ageOk) e.push('Confirm that you are 18 or older.');
      if (!a.freeOk) e.push('Confirm that you are making this will of your own free will.');
      if (!a.trustOk) e.push('A pour-over will works with a living trust. Confirm that you have created yours, or will sign it with this will.');
    } else if (id === 'about') {
      if (clean(a.name).length < 2) e.push('Enter your full legal name.');
      if (!clean(a.county)) e.push('Enter your county.');
      if (!clean(a.signingCounty)) e.push('Choose the county where you’ll sign.');
      if (!a.marital) e.push('Tell us whether you are married or in a registered domestic partnership.');
      if (a.marital === 'married' && !clean(a.spouse)) e.push('Enter your spouse’s or domestic partner’s name.');
    } else if (id === 'children') {
      if (!a.hasChildren) e.push('Tell us whether you have children.');
      if (a.hasChildren === 'yes' && !a.children.some(function (c) { return clean(c.name); })) e.push('Enter at least one child’s name.');
      if (a.hasChildren === 'yes' && a.marital === 'married' && a.children.some(function (c) { return clean(c.name) && !c.rel; })) e.push('For each child, choose whose child they are.');
      if (a.hasChildren === 'yes') {
        syncMinors(a);
        if (!a.anyMinors) e.push('Tell us whether any of your children are under 18.');
        else if (a.anyMinors === 'yes' && !a.children.some(function (c) { return clean(c.name) && c.rel !== 'spouse' && c.minor; })) e.push('Tick each of your children who is under 18.');
      }
    } else if (id === 'trust') {
      if (!clean(a.trustName)) e.push('Enter the name of your trust.');
      if (!handOrig(a) && !newTrustHere(a) && !/^\d{4}-\d{2}-\d{2}$/.test(a.trustDate || '')) e.push('Enter the date your trust was first signed.');
      if (!a.jointTrust) e.push('Tell us whether it is a joint trust.');
      if (a.jointTrust === 'yes' && !clean(a.otherTrustmaker)) e.push('Enter the other person’s name.');
    } else if (id === 'executor') {
      if (planOf(a) !== 'trust' && !clean(a.executor)) e.push('Enter the name of your personal representative.');
      anotherErrors(a, e, 'personal representative', true, (a.successors || []).some(function (x) { return clean(x.name); }), (a.coPRs || []).filter(function (x) { return clean(x.name); }).length);
    } else if (id === 'guardian') {
      guardianErrors(a, e);
    } else if (id === 'propfid') {
      propFidErrors(a, e);
    }
    return e;
  }

  /* ================= DURABLE POWER OF ATTORNEY =================
     Each state has its own file (will/dpoa/alabama.js and so on) with your state document word for word.
     The page loads only the file for the state that was chosen. */

  /* ---------- MORE THAN ONE AGENT AT A TIME (Power of Attorney and Health Care Directive) ----------
     agentMode: 'single' (one agent, backups in order -- the default), 'separate' (co-agents, any one of
     whom may act alone), or 'together' (co-agents who must act together). The wording each choice adds
     lives in the state files (will/dpoa/*.js, will/hcd/*.js) under [[if has_co_agents]]. */
  function coAgentVars(a, v) {
    var mode = a.agentMode === 'separate' || a.agentMode === 'together' ? a.agentMode : 'single';
    var list = mode === 'single' ? [] : (a.coAgents || []).map(function (x) {
      return { co_agent: clean(x.name), co_agent_contact: [clean(x.phone), clean(x.email)].filter(Boolean).join(' | ') };
    }).filter(function (x) { return x.co_agent; });
    v.co_agents = list;
    v.has_co_agents = list.length > 0;
    v.one_co_agent = list.length === 1;
    v.co_separate = mode === 'separate';
    if (a.wantsBackups === 'no' || otherRoleOf(a) === 'backup') { v.co_agents = []; v.has_co_agents = false; v.co_separate = false; }
  }
  function coAgentFields(withContact, backupsNext) {
    var h = field('Will more than one person serve as your agent at the same time?', pills('agentMode', [
      ['single', 'No — one agent, with backups if needed'],
      ['separate', 'Yes — any one of them may act alone'],
      ['together', 'Yes — they must act together']
    ], true), 'Backups only step in if the person before them can\u2019t serve, in the order you list them.');
    if (answers.agentMode === 'separate' || answers.agentMode === 'together') {
      h += field('Your other agent(s)', '<div class="rowset">' + answers.coAgents.map(function (b, i) {
        return '<div class="ben"><input class="input" data-list="coAgents" data-i="' + i + '" data-f="name" value="' + val(b.name) + '" placeholder="Agent ' + (i + 2) + ' full name" aria-label="Agent ' + (i + 2) + ' full name">' +
          (withContact ? '<input class="input" type="tel" data-list="coAgents" data-i="' + i + '" data-f="phone" value="' + val(b.phone) + '" placeholder="Phone" aria-label="Agent ' + (i + 2) + ' phone">' +
            '<input class="input" type="email" data-list="coAgents" data-i="' + i + '" data-f="email" value="' + val(b.email) + '" placeholder="Email (optional)" aria-label="Agent ' + (i + 2) + ' email">' : '') +
          rm('coAgents', i, 'agent ' + (i + 2), answers.coAgents.length > 1) + '</div>';
      }).join('') + '</div>' + addBtn('coAgents', '+ Add another agent'));
    }
    return h;
  }
  /* ANOTHER AGENT (power of attorney and health care directive): one Yes/No first -- "Do you want to name
     another agent?" -- and only after Yes, how that person serves: as a backup (steps in only if the first
     agent can't), or alongside the first agent (either may act alone, or they must act together). No = one
     agent, nobody else in the document. Stored as wantsBackups (yes/no) and otherRole (backup/separate/together);
     agentMode follows otherRole so the state files keep working as before. */
  function agentRows(list, withContact, ph, firstNo) {
    return '<div class="rowset">' + answers[list].map(function (b, i) {
      var n = firstNo + i;
      return '<div class="ben"><input class="input" data-list="' + list + '" data-i="' + i + '" data-f="name" value="' + val(b.name) + '" placeholder="' + ph + ' ' + n + ' full name" aria-label="' + ph + ' ' + n + ' full name">' +
        (withContact ? '<input class="input" type="tel" data-list="' + list + '" data-i="' + i + '" data-f="phone" value="' + val(b.phone) + '" placeholder="Phone" aria-label="' + ph + ' ' + n + ' phone">' +
          '<input class="input" type="email" data-list="' + list + '" data-i="' + i + '" data-f="email" value="' + val(b.email) + '" placeholder="Email (optional)" aria-label="' + ph + ' ' + n + ' email">' : '') +
        rm(list, i, ph.toLowerCase() + ' ' + n, answers[list].length > 1) + '</div>';
    }).join('') + '</div>';
  }
  function otherRoleOf(a) {
    if (a.otherRole) return a.otherRole;
    if (a.agentMode === 'separate' || a.agentMode === 'together') return a.agentMode;
    if ((a.successors || []).some(function (b) { return clean(b.name); })) return 'backup';
    return '';
  }
  function otherAgents(withContact, firstHtml, trustOk) {
    var a = answers, plan = planOf(a);
    var h = planPicker('agent', trustOk);
    if (plan === 'trust') {
      var p = trustPeople();
      if (!p) return h;
      if (!withContact) return h + trustNote('agent');
      /* health care directive: copy the trust's people in once, keeping any phone numbers already typed */
      var known = {};
      [{ name: a.agent, phone: a.agentPhone, email: a.agentEmail }].concat(a.coAgents || [], a.successors || []).forEach(function (r) { if (clean(r.name)) known[clean(r.name)] = r; });
      var row = function (n) { var k = known[n] || {}; return { name: n, phone: k.phone || '', email: k.email || '' }; };
      if (a.agent !== p.first) { a.agentPhone = (known[p.first] || {}).phone || ''; a.agentEmail = (known[p.first] || {}).email || ''; }
      a.agent = p.first; a.coAgents = p.others.map(row); a.successors = p.backups.map(row);
      a.peoplePlan = plan = p.plan;
      h = planPicker('agent', trustOk);
    }
    if (!plan) return h;
    applyPlan(a, plan, 'agent');
    h += firstHtml || '';
    var blank = withContact ? { name: '', phone: '', email: '' } : { name: '' };
    if (plan === 'one') { a.agentMode = 'single'; return h; }
    if (plan === 'backups') {
      a.agentMode = 'single';
      if (!a.successors.length) a.successors = [clone(blank)];
      h += field('Backup agent(s), in order', agentRows('successors', withContact, 'Backup', 1) + addBtn('successors', '+ Add another backup'), 'If your first agent can’t serve, the first backup takes over, then the next.');
    } else {
      a.agentMode = plan;
      if (!a.coAgents.length) a.coAgents = [clone(blank)];
      h += field('Your other agent(s)', agentRows('coAgents', withContact, 'Agent', 2) + addBtn('coAgents', '+ Add another agent'));
      if (!a.successors.length) a.successors = [clone(blank)];
      h += field('Backups <em>(optional)</em>', agentRows('successors', withContact, 'Backup', 1) + addBtn('successors', '+ Add another backup'), 'Backups step in only if the agents above can’t serve, in the order you list them.');
    }
    return h;
  }
  function otherAgentErrors(a, e, withContact) {
    var plan = planOf(a);
    if (!plan) { e.push('Choose how you want to name your agent.'); return; }
    if (plan === 'trust') { if (!trustPeople()) e.push('Your trust doesn\u2019t name a successor trustee yet. Choose another option.'); return; }
    if (plan === 'one') return;
    var role = plan === 'backups' ? 'backup' : plan;
    if (role === 'backup' && !(a.successors || []).some(function (b) { return clean(b.name); })) e.push('Enter the backup agent’s name, or choose “One person.”');
    if (role !== 'backup') coAgentErrors(a, e, withContact);
    if (withContact) (a.successors || []).forEach(function (b, i) {
      var who = clean(b.name) || 'backup ' + (i + 1);
      if (clean(b.phone) && !isCompletePhone(b.phone)) e.push('The phone number for ' + who + ' looks incomplete.');
      if (clean(b.email) && !isCompleteEmail(b.email)) e.push('The email address for ' + who + ' looks incomplete.');
    });
  }
  function coAgentErrors(a, e, withContact) {
    if (a.agentMode === 'separate' || a.agentMode === 'together') {
      if (!(a.coAgents || []).some(function (b) { return clean(b.name); })) e.push('Enter the name of the other agent, or choose that one person will serve.');
      if (withContact) (a.coAgents || []).forEach(function (b, i) {
        var who = clean(b.name) || 'agent ' + (i + 2);
        if (clean(b.phone) && !isCompletePhone(b.phone)) e.push('The phone number for ' + who + ' looks incomplete.');
        if (clean(b.email) && !isCompleteEmail(b.email)) e.push('The email address for ' + who + ' looks incomplete.');
      });
    }
  }

  var EMPTY_DP = {
    state: '', govState: '', ageOk: false, freeOk: false,
    name: '', county: '', signingCounty: '', signingDate: '',
    agent: '', successors: [{ name: '' }],
    agentMode: 'single', coAgents: [{ name: '' }],
    effective: '', determiner: '', facility: '', trustPowers: '', dpRoute: ''
  };
  var ROWS_DP = { successors: { name: '' }, coAgents: { name: '' } };
  var DP_CACHE = {}, DP_FAIL = {}, DP_PENDING = {};
  /* the power of attorney always uses the law of the state where the person lives */
  function dpGov(a) { return a.state || ''; }
  function dpSlug(n) { return String(n).toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''); }
  function dpLoad(name, done) {
    if (!name || DP_CACHE[name] || DP_FAIL[name]) { if (done) done(); return; }
    var have = (window.DPOA_STATES || {})[name];
    if (have) { DP_CACHE[name] = parseTemplate(have); if (done) done(); return; }
    if (DP_PENDING[name]) { DP_PENDING[name].push(done); return; }
    DP_PENDING[name] = [done];
    var s = document.createElement('script');
    function fin() {
      var raw = (window.DPOA_STATES || {})[name];
      if (raw) DP_CACHE[name] = parseTemplate(raw); else DP_FAIL[name] = true;
      var cbs = DP_PENDING[name]; delete DP_PENDING[name];
      cbs.forEach(function (f) { if (f) f(); });
    }
    s.src = 'will/dpoa/' + dpSlug(name) + '.js' + ASSET_V;
    s.onload = fin; s.onerror = fin;
    document.head.appendChild(s);
  }
  function dpSet(a, key) { var t = DP_CACHE[dpGov(a)]; return t ? t.settings[key] : undefined; }
  /* power of attorney backups: a Yes/No first, then the names (on the agent screen) */
  function dpBackups() { return otherAgents(false, '', false); }
  var STEPS_DP = [
    { id: 'start', label: 'Where you live' },
    { id: 'about', label: 'About you' },
    { id: 'agent', label: 'Your agent' },
    { id: 'effective', label: 'When it starts', show: function (a) { return dpSet(a, 'effective_choice') !== 'no'; } },
    { id: 'more', label: 'One more thing', show: function (a) { return (dpSet(a, 'ask_determiner') === 'yes' && a.effective === 'incapacity') || dpSet(a, 'ask_facility') === 'yes'; } },
    /* Minnesota's statutory form can't be added to, so it can't grant trust powers: not asked there */
    { id: 'dproute', label: 'How you\u2019ll sign', show: function (a) { return !!dpSet(a, 'exec_routes'); } },
    { id: 'review', label: 'Review and sign' }
  ];
  function buildVarsDP(a, states, settings) {
    a = withPlan(a, 'agent');
    var v = {}, st = states.map[a.state] || null, gs = states.map[dpGov(a)] || null;
    v.name = clean(a.name); v.name_caps = v.name.toUpperCase();
    v.county = clean(a.county).replace(/\s+county$/i, '');
    v.state = st ? st.name : ''; v.governing_state = gs ? gs.name : v.state;
    /* where the person lives, as the opening line says it: "Travis County, Texas", but "Acadia Parish,
       Louisiana", "Anchorage, Alaska" and "the District of Columbia" -- the county list already carries the
       right word (County, Parish, Borough, City) for each place */
    var place = clean(a.county);
    v.residence = v.state === 'District of Columbia' ? 'the District of Columbia'
      : [place ? (/\b(county|parish|borough|area|city|municipality)$/i.test(place) || v.state === 'Alaska' ? place : place + ' County') : '____________________ County', v.state].filter(Boolean).join(', ');
    v.agent = clean(a.agent);
    v.successors = (a.wantsBackups === 'no' ? [] : (a.successors || [])).map(function (x) { return { successor: clean(x.name) }; }).filter(function (x) { return x.successor; });
    v.has_successors = v.successors.length > 0; v.one_successor = v.successors.length === 1;
    coAgentVars(a, v);
    var choice = dpSet(a, 'effective_choice') !== 'no';
    v.upon_incapacity = choice && a.effective === 'incapacity'; v.effective_immediately = !v.upon_incapacity;
    v.determiner = clean(a.determiner) || v.agent;
    v.covered_facility = a.facility === 'yes';
    v.advanced_powers = false;   /* the standard power of attorney leaves out Article Seven (special powers) */
    v.has_notary = dpSet(a, 'has_notary') === 'yes'; v.has_witness = dpSet(a, 'has_witness') === 'yes'; v.exec_choice = dpSet(a, 'exec_choice') === 'yes';
    /* the statutory short forms (Minnesota, New York) name everyone in one sentence and carry their own signing note */
    v.agent_names = [v.agent].concat(v.co_agents.map(function (x) { return x.co_agent; })).filter(Boolean).join(' and ');
    v.successor_names = v.successors.map(function (x) { return x.successor; }).join(v.successors.length > 2 ? ', ' : ' and ');
    /* statutory_form = yes (always) or single_agent (Illinois: its short form does not allow co-agents, so
       naming co-agents falls back to the custom document and its own signing note) */
    var sf = dpSet(a, 'statutory_form');
    v.statutory_form = sf === 'yes' || (sf === 'single_agent' && !v.has_co_agents);
    v.state_note = (v.has_co_agents && dpSet(a, 'sign_note_co_agents')) || dpSet(a, 'sign_note') || (gs ? gs.note : '');
    /* trust powers: carried from the living trust made here, or answered on the "Your trust" screen */
    /* the "Your trust" question was removed 18 Oct 2026 (Greg): the power of attorney grants no trust powers */
    v.trust_powers_yes = false;
    /* Washington's form can be signed before a notary OR two witnesses: only the chosen one is printed */
    if (dpSet(a, 'exec_routes')) {
      v.dp_route = a.dpRoute || 'NOTARY';
      v.has_notary = v.dp_route === 'NOTARY'; v.has_witness = v.dp_route === 'WITNESSES'; v.exec_choice = false;
    }
    if (v.trust_powers_yes) { v.trust_power_amend = v.trust_power_restate = v.trust_power_revoke = v.trust_power_withdraw = true; v.any_special_trust_power = true; v.advanced_powers = true; }
    if (window.__dpoaForce) Object.assign(v, window.__dpoaForce);   /* used only for testing */
    return v;
  }
  var RENDER_DP = {
    start: function () {
      function opts(sel, blank) {
        return '<option value="">' + blank + '</option>' + states.list.map(function (s) {
          return '<option value="' + esc(s.name) + '"' + (sel === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
        }).join('');
      }
      return stepHead('First, where do you live?', 'A power of attorney is governed by state law. Each state has its own form, its own required notices and its own signing rules.') +
        field('State where you live', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts(answers.state, 'Choose your state') + '</select>') +
        '<div class="checks">' +
        (ABOUT_OK ? '' : '<label class="check"><input type="checkbox" data-k="ageOk"' + (answers.ageOk ? ' checked' : '') + '><span>I am 18 or older.</span></label>' +
        '<label class="check"><input type="checkbox" data-k="freeOk"' + (answers.freeOk ? ' checked' : '') + '><span>I am making this document of my own free will.</span></label>') +
        '</div>';
    },
    about: function () {
      return stepHead('About you', 'Use your name as it appears on your ID.') +
        field('Your full legal name', text('name', 'For example, Maria Elena Alvarez', { auto: 'off' })) +
        field('County where you live', countySelect('county')) +
        signCountyField('This goes in the notary section and the line that says where the document was signed.') +
        signDateField();   /* (Greg, 30 Nov 2026) */
    },
    agent: function () {
      return stepHead('Who should act for you?', 'Your agent is the person who can handle your money and property for you, such as paying bills and dealing with your bank. Your document calls this person your Agent.') + coupleRoleNote('Agent') +
        otherAgents(false, field('Your agent’s full name', text('agent', '')), true);
    },
    dproute: function () {
      return stepHead('How do you plan to sign?', 'In ' + esc(answers.state) + ', you can sign your power of attorney in front of a notary public or in front of two qualified witnesses. Your document will include the section for the way you choose.') +
        field('Choose one', pills('dpRoute', [['NOTARY', 'A notary public'], ['WITNESSES', 'Two witnesses']], true));
    },
    effective: function () {
      return stepHead('When should your agent’s power start?', 'You can cancel this document at any time while you have capacity.') +
        cards('effective', [
          ['now', 'Right away', 'Your agent’s power starts when you sign, and continues if you later lose capacity. You can still manage your own affairs.'],
          ['incapacity', 'Only if I become incapacitated', 'Your agent’s power starts only after your incapacity has been established the way your document describes.']
        ]);
    },
    more: function () {
      var h = stepHead('One more thing for ' + esc(dpGov(answers)), 'Your state’s form asks for this.');
      if (dpSet(answers, 'ask_determiner') === 'yes' && answers.effective === 'incapacity') {
        h += field('Who decides whether you are incapacitated?', text('determiner', 'Leave blank to use your agent'), 'Your state’s form needs a named person for this, such as your agent or your doctor. If you leave it blank, we use your agent.');
      }
      if (dpSet(answers, 'ask_facility') === 'yes') {
        h += field('Do you live in, or are you about to move into, a hospital, assisted-living, nursing or similar care facility?', pills('facility', [['yes', 'Yes'], ['no', 'No']], true), 'Your state has an extra rule for people in a care facility.');
      }
      return h;
    },
    review: function () {
      var v = buildVarsDP(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      var agent = esc(v.agent) + (v.has_co_agents ? ' and ' + esc(v.co_agents.map(function (x) { return x.co_agent; }).join(', ')) + (v.co_separate ? ' (each may act alone)' : ' (must act together)') : '') + (v.has_successors ? '<br>Backup(s): ' + esc(v.successors.map(function (x) { return x.successor; }).join(', ')) : '');
      var starts = dpSet(answers, 'effective_choice') === 'no' ? 'Right away (the only option in ' + esc(v.governing_state) + ')' : (answers.effective === 'incapacity' ? 'Only if I become incapacitated' : (answers.effective === 'now' ? 'Right away' : ''));
      return stepHead('Your power of attorney is ready to review', 'Read every word. Then download the PDF, print it, and follow your signing steps.') +
        '<div class="sum">' +
        row('Lives in', esc([v.county ? v.county + ' County' : '', v.state].filter(Boolean).join(', ')), 'start') +
        row('Form used', esc(v.governing_state), 'start') +
        row('Name', esc(v.name), 'about') +
        row('Agent', agent, 'agent') +
        row('Starts', starts, dpSet(answers, 'effective_choice') === 'no' ? 'start' : 'effective') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateDP(id) {
    var a = answers, e = [], st = states.map[a.state], gs = null;
    if (id === 'start') {
      if (!st) e.push('Choose the state where you live.');
      else if (!st.supported) e.push(st.note || 'We can’t offer this document in that state yet.');
      if (gs && !gs.supported) e.push(gs.note || 'We can’t offer this document for that state yet.');
      if (!a.ageOk) e.push('Confirm that you are 18 or older.');
      if (!a.freeOk) e.push('Confirm that you are making this document of your own free will.');
    } else if (id === 'about') {
      if (clean(a.name).length < 2) e.push('Enter your full legal name.');
      if (!clean(a.county)) e.push('Enter your county.');
      if (!clean(a.signingCounty)) e.push('Choose the county where you’ll sign.');
    } else if (id === 'agent') {
      if (planOf(a) !== 'trust' && !clean(a.agent)) e.push('Enter the name of your agent.');
      otherAgentErrors(a, e, false);
    } else if (id === 'dproute') {
      if (!a.dpRoute) e.push('Choose how you plan to sign.');
    } else if (id === 'effective') {
      if (!a.effective) e.push('Choose when your agent’s power should start.');
    } else if (id === 'more') {
      if (dpSet(a, 'ask_facility') === 'yes' && !a.facility) e.push('Answer the care-facility question.');
    }
    return e;
  }

  /* ================= DEMENTIA AND COGNITIVE DECLINE CARE PREFERENCES =================
     A supplement to a health-care directive, not a stand-alone grant of authority (see the notes at the
     top of will/dementia-template.js). No state-specific legal text: it attaches to whatever health-care
     directive the person already has, so it asks fewer questions than the will or the power of attorney. */
  var EMPTY_DEM = {
    state: '', capableOk: false, capacityCheck: '',
    name: '', signingDate: '',
    valueAutonomy: false, valueComfort: false, valueCustom: false, valueCustomText: '',
    approach: '', customizeStages: false, mildGoal: '', moderateGoal: '', advancedGoal: '',
    hospitalization: '', infection: '', polst: '',
    homePref: false, memoryCareOk: false, routinesText: '',
    anhText: '', burdensomeText: ''
  };
  var ROWS_DEM = {};
  var STEPS_DEM = [
    { id: 'start', label: 'About you' },
    { id: 'values', label: 'Your values' },
    { id: 'goals', label: 'Goals of care' },
    { id: 'choices', label: 'Practical choices' },
    { id: 'setting', label: 'Where you live' },
    { id: 'more', label: 'Anything else' },
    { id: 'review', label: 'Review and sign' }
  ];
  function bigCheck(k, label, desc, rerender) {
    return '<label class="check big"><input type="checkbox" data-k="' + k + '"' + (rerender ? ' data-rerender' : '') + (answers[k] ? ' checked' : '') + '><span><strong>' + label + '</strong><span>' + desc + '</span></span></label>';
  }
  var GOAL_LABELS = {
    FULL_TREATMENT: 'Prolong life',
    SELECTIVE_TREATMENT: 'Selective treatment',
    COMFORT_FOCUSED: 'Comfort-focused'
  };
  var APPROACH_MAP = {
    full: { mild: 'FULL_TREATMENT', moderate: 'FULL_TREATMENT', advanced: 'FULL_TREATMENT' },
    balanced: { mild: 'FULL_TREATMENT', moderate: 'SELECTIVE_TREATMENT', advanced: 'COMFORT_FOCUSED' },
    comfort: { mild: 'COMFORT_FOCUSED', moderate: 'COMFORT_FOCUSED', advanced: 'COMFORT_FOCUSED' }
  };
  function stageGoal(stage) {
    var explicit = { mild: answers.mildGoal, moderate: answers.moderateGoal, advanced: answers.advancedGoal }[stage];
    if (answers.customizeStages && explicit) return explicit;
    var m = APPROACH_MAP[answers.approach];
    return m ? m[stage] : '';
  }
  function buildVarsDementia(a, states, settings) {
    var v = {}, st = states.map[a.state] || null;
    v.name = clean(a.name); v.name_caps = v.name.toUpperCase();
    v.state = st ? st.name : '';
    v.value_autonomy = !!a.valueAutonomy; v.value_comfort = !!a.valueComfort;
    v.value_custom = !!a.valueCustom && !!clean(a.valueCustomText); v.value_custom_text = clean(a.valueCustomText);
    v.any_value = v.value_autonomy || v.value_comfort || v.value_custom;
    var mg = stageGoal('mild'), og = stageGoal('moderate'), ag = stageGoal('advanced');
    v.mild_full = mg === 'FULL_TREATMENT'; v.mild_selective = mg === 'SELECTIVE_TREATMENT'; v.mild_comfort = mg === 'COMFORT_FOCUSED';
    v.moderate_full = og === 'FULL_TREATMENT'; v.moderate_selective = og === 'SELECTIVE_TREATMENT'; v.moderate_comfort = og === 'COMFORT_FOCUSED';
    v.advanced_full = ag === 'FULL_TREATMENT'; v.advanced_selective = ag === 'SELECTIVE_TREATMENT'; v.advanced_comfort = ag === 'COMFORT_FOCUSED';
    v.hosp_beneficial = a.hospitalization === 'beneficial'; v.hosp_limit = a.hospitalization === 'limit';
    v.infect_ordinary = a.infection === 'ordinary'; v.infect_selective = a.infection === 'selective'; v.infect_comfort = a.infection === 'comfort';
    v.anh_guidance = !!clean(a.anhText); v.anh_text = clean(a.anhText);
    v.burdensome_guidance = !!clean(a.burdensomeText); v.burdensome_text = clean(a.burdensomeText);
    v.home_pref = !!a.homePref; v.memory_care_ok = !!a.memoryCareOk; v.any_setting = v.home_pref || v.memory_care_ok;
    v.routines_yes = !!clean(a.routinesText); v.routines_text = clean(a.routinesText);
    v.polst_yes = a.polst === 'yes';
    v.state_note = st ? st.note : '';
    return v;
  }
  var RENDER_DEM = {
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      var h = stepHead('Let’s start with the basics', 'This document goes with your health-care directive. It doesn’t appoint anyone or change any powers on its own.') +
        field('Your full legal name', text('name', 'For example, Maria Elena Alvarez', { auto: 'off' })) +
        field('State where you live', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        '<div class="checks">' +
        (ABOUT_OK ? '' : '<label class="check"><input type="checkbox" data-k="capableOk"' + (answers.capableOk ? ' checked' : '') + '><span>I am 18 or older, and I am making this of my own free will.</span></label>') +
        '</div>' +
        field('Right now, are you able to understand this document and communicate your own wishes?', pills('capacityCheck', [['yes', 'Yes'], ['unsure', 'I’m not sure']], true)) +
        signDateField('Sign it the same day as your health care directive.');   /* (Greg, 30 Nov 2026: a document bought on its own had no date to use) */
      if (answers.capacityCheck === 'unsure') {
        h += '<div class="restored">That’s okay — this will be here whenever you’re ready. If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.</div>';
      }
      return h;
    },
    values: function () {
      return stepHead('Which values matter most to you?', 'Select any that fit. These guide your agent when the exact situation can’t be predicted. This is optional.') +
        '<div class="checks big">' +
        bigCheck('valueAutonomy', 'Independence and familiarity', 'Preserving my autonomy, familiar routines, relationships, and say in decisions, as much as reasonably possible.') +
        bigCheck('valueComfort', 'Comfort first', 'Comfort and relief of pain and distress, avoiding treatment or care settings that impose real burden for little benefit.') +
        bigCheck('valueCustom', 'Something else', 'I want to add my own words.', true) +
        '</div>' +
        (answers.valueCustom ? field('In your own words', textarea('valueCustomText', 'What else matters to you?')) : '');
    },
    goals: function () {
      var h = stepHead('As memory or thinking problems get worse, what’s your overall approach to medical care?', 'You can pick one overall approach, or set it separately for mild, moderate and advanced decline if you’d rather.') +
        cards('approach', [
          ['full', 'Treat everything, at every stage', 'Medical care generally aimed at prolonging life, whatever stage I’m in.'],
          ['balanced', 'Balance treatment with comfort as it gets worse', 'Treat illness early on; as decline becomes more severe, shift the focus toward comfort..'],
          ['comfort', 'Comfort first, from the start', 'Comfort and quality of life come first, even at a mild stage.']
        ]);
      h += '<label class="check" style="margin-top:16px"><input type="checkbox" data-k="customizeStages"' + (answers.customizeStages ? ' checked' : '') + ' data-rerender><span>Set this separately for mild, moderate and advanced decline</span></label>';
      if (answers.customizeStages) {
        var goalOpts = [['FULL_TREATMENT', GOAL_LABELS.FULL_TREATMENT], ['SELECTIVE_TREATMENT', GOAL_LABELS.SELECTIVE_TREATMENT], ['COMFORT_FOCUSED', GOAL_LABELS.COMFORT_FOCUSED]];
        var m = APPROACH_MAP[answers.approach] || {};
        function stageField(key, label, desc) {
          if (!answers[key]) answers[key] = m[{ mildGoal: 'mild', moderateGoal: 'moderate', advancedGoal: 'advanced' }[key]] || '';
          return field(label, '<select class="input" data-k="' + key + '">' + goalOpts.map(function (o) { return '<option value="' + o[0] + '"' + (answers[key] === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>', desc);
        }
        h += stageField('mildGoal', 'Mild cognitive decline', 'Noticeable memory or reasoning problems, but I can still communicate and take part in decisions.') +
          stageField('moderateGoal', 'Moderate cognitive decline', 'I need substantial help with daily activities and may be confused in unfamiliar settings.') +
          stageField('advancedGoal', 'Advanced cognitive decline', 'I am profoundly impaired and depend on others for most or all personal care.');
      }
      return h;
    },
    choices: function () {
      return stepHead('A few practical choices', 'These give your health-care agent and care team more specific guidance. Each is optional.') +
        field('If cognitive decline makes unfamiliar settings especially hard, how do you feel about hospital transfers?', cards('hospitalization', [
          ['beneficial', 'Hospitalize when it helps', 'Permit hospital transfer when my agent and treating professionals believe it’s likely to meaningfully help.'],
          ['limit', 'Treat me where I am when possible', 'Prefer treatment in my current residence or care setting, and avoid transfers likely to cause distress or disorientation for limited benefit.']
        ])) +
        field('How should infections generally be treated?', cards('infection', [
          ['ordinary', 'Ordinary treatment', 'Treat infections normally whenever medically appropriate.'],
          ['selective', 'Treat when it helps', 'Treat infections when it’s likely to improve comfort or restore function; my agent may decline treatment that would mainly prolong dying.'],
          ['comfort', 'Comfort only once advanced', 'During advanced decline, focus on comfort and symptom relief rather than treating infections to prolong life.']
        ])) +
        field('Would you like your agent to consider discussing a POLST or similar medical order with your clinician if appropriate?', pills('polst', [['yes', 'Yes'], ['no', 'No']]), 'A POLST (or MOLST/POST) is a medical order completed with a clinician, not an estate-planning document.');
    },
    setting: function () {
      return stepHead('Where you’d prefer to live and be cared for', 'This records a preference. It doesn’t require anyone to provide care that isn’t safe or available.') +
        '<div class="checks big">' +
        bigCheck('homePref', 'Stay home as long as possible', 'I prefer to remain at home, or somewhere just as familiar, for as long as my needs can be safely met there.') +
        bigCheck('memoryCareOk', 'Care facilities are okay if needed', 'I accept assisted living, memory care, or skilled nursing when reasonably necessary for safety or care.') +
        '</div>' +
        field('Anything else — people, routines, activities, faith, culture, pets — you’d especially want preserved?', textarea('routinesText', 'For example: my dog, Sunday church, listening to jazz...'), 'Optional. Helps future caregivers understand what makes daily life feel familiar and comforting to you.');
    },
    more: function () {
      return stepHead('Anything else for your health-care agent?', 'Both of these are optional. Your health-care directive already covers the legally operative instructions on feeding tubes and life support — use these only to add dementia-specific guidance.') +
        field('Guidance about feeding tubes or artificial hydration, specific to advanced cognitive decline', textarea('anhText', 'Optional additional guidance...')) +
        field('Guidance about surgery, intensive care, or other burdensome treatment', textarea('burdensomeText', 'Optional additional guidance...'));
    },
    review: function () {
      var v = buildVarsDementia(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      var approachLabel = { full: 'Treat everything, at every stage', balanced: 'Balance treatment with comfort as it gets worse', comfort: 'Comfort first, from the start' }[answers.approach];
      return stepHead('Your care preferences are ready to review', 'Read every word. Then download the PDF, print it, and attach it to your health-care directive.') +
        '<div class="sum">' +
        row('Name', esc(v.name), 'start') +
        row('State', esc(v.state), 'start') +
        row('Overall approach', esc(approachLabel || ''), 'goals') +
        row('Hospital transfer', answers.hospitalization === 'beneficial' ? 'Hospitalize when it helps' : (answers.hospitalization === 'limit' ? 'Treat me where I am when possible' : ''), 'choices') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateDementia(id) {
    var a = answers, e = [];
    if (id === 'start') {
      if (clean(a.name).length < 2) e.push('Enter your full legal name.');
      if (!a.state) e.push('Choose your state.');
      if (!a.capableOk) e.push('Confirm that you are 18 or older and acting of your own free will.');
    } else if (id === 'goals') {
      if (!a.approach) e.push('Choose an overall approach to care.');
    } else if (id === 'choices') {
      if (!a.hospitalization) e.push('Choose a hospital-transfer preference.');
      if (!a.infection) e.push('Choose how infections should generally be treated.');
    }
    return e;
  }

  /* ================= ADVANCE HEALTH CARE DIRECTIVE =================
     Each state has its own file (will/hcd/alabama.js and so on) with your state document word for word.
     The page loads only the file for the state that was chosen. Counties come from will/counties.js. */
  var EMPTY_HCD = {
    state: '', ageOk: false, freeOk: false,
    name: '', dob: '', phone: '', address: '',
    agent: '', agentPhone: '', agentEmail: '',
    agentMode: 'single', coAgents: [{ name: '', phone: '', email: '' }],
    successors: [{ name: '', phone: '', email: '' }],
    lifeSupport: '', nutrition: '', hydration: '',
    anatomicalGift: '', anatomicalGiftText: '',
    valuesYes: '', valuesText: '', limitationsYes: '', limitationsText: '', additionalYes: '', additionalText: '',
    caSkilledNursing: '', ctDmhas: '', ctDds: '', ctPregnancy: '', ctPregnancyText: '',
    azUnableToSign: '', azPsychAdmission: '', azFuneralAuthority: '', neSecondPhysician: '', ohUnconsciousAnh: '',
    signingCounty: '', signingDate: '', execRoute: ''
  };
  var ROWS_HCD = { successors: { name: '', phone: '', email: '' }, coAgents: { name: '', phone: '', email: '' } };
  var HCD_CACHE = {}, HCD_FAIL = {}, HCD_PENDING = {};
  function hcdSlug(n) { return String(n).toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''); }
  function hcdLoad(name, done) {
    if (!name || HCD_CACHE[name] || HCD_FAIL[name]) { if (done) done(); return; }
    var have = (window.HCD_STATES || {})[name];
    if (have) { HCD_CACHE[name] = parseTemplate(have); if (done) done(); return; }
    if (HCD_PENDING[name]) { HCD_PENDING[name].push(done); return; }
    HCD_PENDING[name] = [done];
    var s = document.createElement('script');
    function fin() {
      var raw = (window.HCD_STATES || {})[name];
      if (raw) HCD_CACHE[name] = parseTemplate(raw); else HCD_FAIL[name] = true;
      var cbs = HCD_PENDING[name]; delete HCD_PENDING[name];
      cbs.forEach(function (f) { if (f) f(); });
    }
    s.src = 'will/hcd/' + hcdSlug(name) + '.js' + ASSET_V;
    s.onload = fin; s.onerror = fin;
    document.head.appendChild(s);
  }
  function hcdSet(a, key) { var t = HCD_CACHE[a.state]; return t ? t.settings[key] : undefined; }
  function hcdAskAny(a) {
    return ['ca_skilled_nursing', 'ct_dmhas', 'ct_dds', 'ct_pregnancy', 'az_unable_to_sign', 'az_psych_admission',
      'az_funeral_authority', 'ne_second_physician', 'oh_unconscious_anh'].some(function (f) { return hcdSet(a, 'ask_' + f) === 'yes'; });
  }
  function hcdBackups() { return otherAgents(true, '', false); }
  var STEPS_HCD = [
    { id: 'start', label: 'Where you live' },
    { id: 'about', label: 'About you' },
    { id: 'agent', label: 'Your health care agent' },
    { id: 'successor', label: 'Successor agent', show: function () { return false; } },   /* now asked on the agent screen */
    { id: 'treatment', label: 'Life-sustaining treatment' },
    { id: 'nutrition', label: 'Nutrition and hydration' },
    { id: 'gifts', label: 'Anatomical gifts' },
    { id: 'guidance', label: 'Additional guidance' },
    { id: 'special', label: 'One more thing', show: function (a) { return hcdAskAny(a); } },
    { id: 'signing', label: 'Signing' },
    { id: 'review', label: 'Review and sign' }
  ];
  function countyKey(x) { return clean(x).toLowerCase().replace(/\s+(county|parish|borough|census area|municipality)$/, ''); }
  /* "County where you'll sign": once the county someone lives in is known, it is the signing county too, shown
     as plain text with a box to tick for a different county (21 Nov 2026, Greg: the questions seemed to ask for
     the county twice). Ticked, or carried in as a different county from another document, the list shows. */
  function signCountyField(hint) {
    var home = clean(answers.county);
    var other = '<label class="check"><input type="checkbox" data-k="signCountyOther"' + (answers.signCountyOther ? ' checked' : '') + ' data-rerender><span>I\u2019ll sign in a different county</span></label>';
    if (!home) return field('County where you\u2019ll sign', countySelect('signingCounty'), hint);
    if (!answers.signCountyOther) return field('County where you\u2019ll sign', '<p class="sign-county">' + esc(home) + '</p>' + other);
    return field('County where you\u2019ll sign', countySelect('signingCounty'), hint) + other;
  }
  /* keeps the signing county the same as the home county (and following it if that changes) unless someone
     chose a different one; a different county carried in from another document counts as chosen */
  function syncSignCounty(a) {
    if (!('signingCounty' in a) || !clean(a.county) || a.signCountyOther) return;
    if (!a.signingCounty || a.signingCounty === a.signCountyFrom || countyKey(a.signingCounty) === countyKey(a.county)) { a.signingCounty = a.county; a.signCountyFrom = a.county; }
    else a.signCountyOther = true;
  }
  function countySelect(k, disabledHint) {
    var abbr = (window.HCD_STATE_ABBR || {})[answers.state];
    var list = (window.HCD_COUNTY_DATA || {})[abbr] || [];
    if (!list.length) return '<select class="input" data-k="' + k + '" autocomplete="off" disabled><option>' + esc(disabledHint || 'Choose your state first') + '</option></select>';
    var opts = '<option value="">Choose your county</option>' + list.map(function (c) {
      var label = c.replace(/ County$/, '');
      var hit = answers[k] === c || (answers[k] && countyKey(answers[k]) === countyKey(c));
      if (hit && answers[k] !== c) answers[k] = c;   /* an older "King" becomes the list's "King County" */
      return '<option value="' + esc(c) + '"' + (hit ? ' selected' : '') + '>' + esc(label) + '</option>';
    }).join('');
    return '<select class="input" data-k="' + k + '" autocomplete="off">' + opts + '</select>';
  }
  function buildVarsHCD(a, states, settings) {
    a = withPlan(a, 'agent');
    var v = {}, st = states.map[a.state] || null;
    v.name = clean(a.name); v.name_caps = v.name.toUpperCase();
    v.dob = longDate(a.dob) || clean(a.dob); v.phone = clean(a.phone); v.address = clean(a.address);
    v.state = st ? st.name : '';
    v.county = clean(a.signingCounty).replace(/\s+county$/i, '');
    v.agent = clean(a.agent);
    v.agent_contact = [clean(a.agentPhone), clean(a.agentEmail)].filter(Boolean).join(' | ');
    v.successors = (a.wantsBackups === 'no' ? [] : (a.successors || [])).map(function (x) {
      return { successor: clean(x.name), successor_contact: [clean(x.phone), clean(x.email)].filter(Boolean).join(' | ') };
    }).filter(function (x) { return x.successor; });
    v.has_successors = v.successors.length > 0; v.one_successor = v.successors.length === 1;
    coAgentVars(a, v);
    v.life_support = a.lifeSupport; v.nutrition = a.nutrition; v.hydration = a.hydration;
    v.anatomical_gift = a.anatomicalGift; v.anatomical_gift_text = clean(a.anatomicalGiftText);
    v.values_instructions = (a.valuesYes === 'yes' && clean(a.valuesText)) ? 'YES' : 'NO'; v.values_instructions_text = clean(a.valuesText);
    v.agent_limitations = (a.limitationsYes === 'yes' && clean(a.limitationsText)) ? 'YES' : 'NO'; v.agent_limitations_text = clean(a.limitationsText);
    v.additional_instructions = (a.additionalYes === 'yes' && clean(a.additionalText)) ? 'YES' : 'NO'; v.additional_instructions_text = clean(a.additionalText);
    v.has_custom_instructions = v.values_instructions === 'YES' || v.agent_limitations === 'YES' || v.additional_instructions === 'YES';
    v.ca_skilled_nursing = a.caSkilledNursing === 'yes';
    v.ct_dmhas = a.ctDmhas === 'yes'; v.ct_dds = a.ctDds === 'yes';
    v.ct_pregnancy = a.ctPregnancy; v.ct_pregnancy_text = clean(a.ctPregnancyText);
    v.az_unable_to_sign = a.azUnableToSign === 'yes'; v.az_psych_admission = a.azPsychAdmission === 'yes'; v.az_funeral_authority = a.azFuneralAuthority === 'yes';
    v.ne_second_physician = a.neSecondPhysician === 'yes'; v.oh_unconscious_anh = a.ohUnconsciousAnh === 'yes';
    v.sc_optional_notary = true;
    var choice = hcdSet(a, 'exec_choice') === 'yes';
    v.exec_route = choice ? a.execRoute : hcdSet(a, 'exec_route_default');
    v.exec_choice = choice; v.has_witness = hcdSet(a, 'has_witness') === 'yes'; v.has_notary = hcdSet(a, 'has_notary') === 'yes';
    /* the person picked how they'll sign: the document carries only that route, so the signing steps do too */
    if (choice && a.execRoute) {
      v.has_witness = /WITNESS/.test(a.execRoute);
      v.has_notary = !v.has_witness;
      v.exec_route_label = { WITNESSES: 'two witnesses', WITNESS: 'one witness', NOTARY: 'a notary public', NOTARY_OR_JUSTICE_OF_PEACE: 'a notary public or justice of the peace', ACKNOWLEDGMENT: 'a notary public' }[a.execRoute] || '';
    }
    v.state_note = st ? st.note : '';
    return v;
  }
  var HCD_ROUTE_LABELS = { WITNESSES: 'Two witnesses', WITNESS: 'One witness', NOTARY: 'A notary public', NOTARY_OR_JUSTICE_OF_PEACE: 'A notary public or justice of the peace', ACKNOWLEDGMENT: 'Notarized acknowledgment' };
  var RENDER_HCD = {
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('First, where do you live?', 'A health care directive is governed by your state’s law, and the wording your state requires is different from every other state’s.') +
        field('State where you live', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        '<div class="checks">' +
        (ABOUT_OK ? '' : '<label class="check"><input type="checkbox" data-k="ageOk"' + (answers.ageOk ? ' checked' : '') + '><span>I am 18 or older.</span></label>' +
        '<label class="check"><input type="checkbox" data-k="freeOk"' + (answers.freeOk ? ' checked' : '') + '><span>I am making this document of my own free will.</span></label>') +
        '</div>';
    },
    about: function () {
      return stepHead('About you', 'This information identifies you on the document.') +
        field('Your full legal name', text('name', 'For example, Maria Elena Alvarez', { auto: 'off' })) +
        field('Date of birth', '<input class="input" type="date" data-k="dob" value="' + val(answers.dob) + '">') +
        field('Phone', text('phone', '', { auto: 'tel' })) +
        field('Home address', textarea('address', 'Street, city, state, ZIP'));
    },
    agent: function () {
      return stepHead('Who should make health care decisions for you?', 'Your health care agent can see your medical information and make treatment decisions if you’re unable to.') + coupleRoleNote('health care agent') +
        otherAgents(true, field('Your agent’s full name', text('agent', '')) +
          field('Agent’s phone', text('agentPhone', '', { auto: 'tel' })) +
          field('Agent’s email (optional)', text('agentEmail', '', { auto: 'email' })), true);
    },
    successor: function () {
      return stepHead('Backup agents', '') + hcdBackups();
    },
    treatment: function () {
      return stepHead('If you had a condition your directive covers, what should happen with life-sustaining treatment?', 'This is the central choice in your directive. “Life-sustaining treatment” means medical care that would sustain or prolong life, such as a ventilator, CPR, or dialysis.') +
        cards('lifeSupport', [
          ['DO_NOT_PROLONG', 'Let me go naturally', 'If I have an incurable or irreversible condition, am permanently unconscious, or am otherwise covered by my directive, I want to be allowed to die naturally, with comfort care.'],
          ['PROLONG', 'Prolong my life', 'I want medically appropriate life-sustaining treatment provided and continued, regardless of my condition or chance of recovery.'],
          ['AGENT_DECIDES', 'Let my agent decide', 'I want my health care agent to make this decision at the time, guided by my values and the standards in my directive.']
        ]);
    },
    nutrition: function () {
      return stepHead('Artificial nutrition and hydration', 'These are treated separately from other life-sustaining treatment: a feeding tube (nutrition) and IV fluids (hydration).') +
        field('Artificial nutrition (a feeding tube)', cards('nutrition', [
          ['WITHHOLD_WITHDRAW', 'Withhold or withdraw', 'Under the circumstances I selected above for life-sustaining treatment.'],
          ['CONTINUE', 'Provide or continue', 'Provide artificial nutrition even if other life-sustaining treatment is withheld.'],
          ['AGENT_DECIDES', 'Let my agent decide', '']
        ])) +
        field('Artificial hydration (IV fluids)', cards('hydration', [
          ['WITHHOLD_WITHDRAW', 'Withhold or withdraw', 'Under the circumstances I selected above for life-sustaining treatment.'],
          ['CONTINUE', 'Provide or continue', 'Provide artificial hydration even if other life-sustaining treatment is withheld.'],
          ['AGENT_DECIDES', 'Let my agent decide', '']
        ]));
    },
    gifts: function () {
      var h = stepHead('Anatomical gifts', 'This is about donating your organs and tissue after death. It has nothing to do with your health care agent’s authority while you’re alive.') +
        cards('anatomicalGift', [
          ['YES', 'Yes, I authorize a donation', ''],
          ['AGENT_DECIDES', 'Let my agent decide', ''],
          ['NO', 'No, I do not authorize a donation', '']
        ]);
      if (answers.anatomicalGift === 'YES') h += field('Anything specific about the donation? (optional)', textarea('anatomicalGiftText', 'For example: any organ or tissue needed, or only for transplantation'));
      return h;
    },
    guidance: function () {
      return stepHead('Anything else for your agent?', 'All three of these are optional.') +
        field('Values you want your agent to consider', pills('valuesYes', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.valuesYes === 'yes' ? textarea('valuesText', 'Religious, spiritual, cultural, or personal values...') : '') +
        field('Limits on your agent’s authority', pills('limitationsYes', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.limitationsYes === 'yes' ? textarea('limitationsText', 'For example: my agent may not authorize a specific treatment...') : '') +
        field('Other instructions not covered above', pills('additionalYes', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.additionalYes === 'yes' ? textarea('additionalText', 'Anything else you want in writing...') : '');
    },
    special: function () {
      var h = stepHead(esc(answers.state) + ' asks a few more questions', 'Your state’s document needs this to be complete.');
      if (hcdSet(answers, 'ask_ca_skilled_nursing') === 'yes') h += field('Are you currently a patient or resident in a skilled nursing facility?', pills('caSkilledNursing', [['yes', 'Yes'], ['no', 'No']]), 'California requires an extra witness statement from a patient advocate or ombudsman if so.');
      if (hcdSet(answers, 'ask_ct_dmhas') === 'yes') h += field('Are you currently a resident of a facility run by Connecticut’s Department of Mental Health and Addiction Services (DMHAS)?', pills('ctDmhas', [['yes', 'Yes'], ['no', 'No']]));
      if (hcdSet(answers, 'ask_ct_dds') === 'yes') h += field('Are you currently a resident of a facility run by Connecticut’s Department of Developmental Services (DDS)?', pills('ctDds', [['yes', 'Yes'], ['no', 'No']]));
      if (hcdSet(answers, 'ask_ct_pregnancy') === 'yes') {
        h += field('If you are pregnant when this directive would otherwise apply, what do you want to happen?', cards('ctPregnancy', [
          ['SUPPORT_LIVE_BIRTH', 'Support the pregnancy', 'Accept life-support if it would allow the pregnancy to reach a live birth.'],
          ['APPLY_WITHOUT_MODIFICATION', 'No change', 'Apply my directive without changes, to the extent Connecticut law permits.'],
          ['CUSTOM', 'Write my own instructions', '']
        ]));
        if (answers.ctPregnancy === 'CUSTOM') h += textarea('ctPregnancyText', 'Your instructions...');
      }
      if (hcdSet(answers, 'ask_az_unable_to_sign') === 'yes') h += field('Do you expect you may be physically unable to sign your own name, for example because of a disability?', pills('azUnableToSign', [['yes', 'Yes'], ['no', 'No']]), 'Arizona allows someone else to sign on your behalf, with a witness or notary verifying your wishes, if so.');
      if (hcdSet(answers, 'ask_az_psych_admission') === 'yes') h += field('Do you want to give your agent authority to consent to your admission to an inpatient psychiatric facility, if needed?', pills('azPsychAdmission', [['yes', 'Yes'], ['no', 'No']]));
      if (hcdSet(answers, 'ask_az_funeral_authority') === 'yes') h += field('Do you want to give your agent authority to arrange your funeral, burial, or cremation after your death?', pills('azFuneralAuthority', [['yes', 'Yes'], ['no', 'No']]));
      if (hcdSet(answers, 'ask_ne_second_physician') === 'yes') h += field('Do you want to require a second physician to confirm you lack capacity before your agent can act?', pills('neSecondPhysician', [['yes', 'Yes'], ['no', 'No']]));
      if (hcdSet(answers, 'ask_oh_unconscious_anh') === 'yes') h += field('Ohio law requires you to say this separately: do you want your agent to be able to withhold or withdraw artificial nutrition and hydration if you are permanently unconscious?', pills('ohUnconsciousAnh', [['yes', 'Yes'], ['no', 'No']]));
      return h;
    },
    signing: function () {
      var h = stepHead('Signing', 'This fills in the county on your document’s notary or witness section.') +
        signCountyField('') +
        signDateField();
      if (hcdSet(answers, 'exec_choice') === 'yes') {
        var routes = (hcdSet(answers, 'exec_routes') || '').split(',').filter(Boolean);
        h += field('How do you plan to sign?', pills('execRoute', routes.map(function (r) { return [r, HCD_ROUTE_LABELS[r] || r]; })), 'Your state offers more than one way.');
      }
      return h;
    },
    review: function () {
      var v = buildVarsHCD(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      return stepHead('Your health care directive is ready to review', 'Read every word. Then download the PDF, print it, and follow your signing steps.') +
        '<div class="sum">' +
        row('State', esc(v.state), 'start') +
        row('Name', esc(v.name), 'about') +
        row('Health care agent', esc(v.agent) + (v.has_co_agents ? ' and ' + esc(v.co_agents.map(function (x) { return x.co_agent; }).join(', ')) + (v.co_separate ? ' (each may act alone)' : ' (must act together)') : ''), 'agent') +
        row('Life-sustaining treatment', { DO_NOT_PROLONG: 'Let me go naturally', PROLONG: 'Prolong my life', AGENT_DECIDES: 'Let my agent decide' }[answers.lifeSupport] || '', 'treatment') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateHCD(id) {
    var a = answers, e = [], st = states.map[a.state];
    if (id === 'start') {
      if (!st) e.push('Choose your state.');
      else if (!st.supported) e.push(st.note || 'We can’t offer this document in that state yet.');
      if (!a.ageOk) e.push('Confirm that you are 18 or older.');
      if (!a.freeOk) e.push('Confirm that you are making this document of your own free will.');
    } else if (id === 'about') {
      if (clean(a.name).length < 2) e.push('Enter your full legal name.');
      if (clean(a.phone) && !isCompletePhone(a.phone)) e.push('Your phone number looks incomplete.');
    } else if (id === 'agent') {
      if (!clean(a.agent)) e.push('Enter the name of your health care agent.');
      if (clean(a.agentPhone) && !isCompletePhone(a.agentPhone)) e.push('Your agent’s phone number looks incomplete.');
      if (clean(a.agentEmail) && !isCompleteEmail(a.agentEmail)) e.push('Your agent’s email address looks incomplete.');
      otherAgentErrors(a, e, true);
    } else if (id === 'successor') {
      if (!a.wantsBackups) e.push('Choose whether you want to name a backup agent.');
      if (a.wantsBackups === 'yes' && !(a.successors || []).some(function (b) { return clean(b.name); })) e.push('Enter a backup agent\u2019s name, or choose \u201cNo backup.\u201d');
      if (a.wantsBackups === 'yes') (a.successors || []).forEach(function (b, i) {
        var who = clean(b.name) || 'backup ' + (i + 1);
        if (clean(b.phone) && !isCompletePhone(b.phone)) e.push('The phone number for ' + who + ' looks incomplete.');
        if (clean(b.email) && !isCompleteEmail(b.email)) e.push('The email address for ' + who + ' looks incomplete.');
      });
    } else if (id === 'treatment') {
      if (!a.lifeSupport) e.push('Choose your life-sustaining treatment preference.');
    } else if (id === 'nutrition') {
      if (!a.nutrition) e.push('Choose your artificial nutrition preference.');
      if (!a.hydration) e.push('Choose your artificial hydration preference.');
    } else if (id === 'gifts') {
      if (!a.anatomicalGift) e.push('Choose an anatomical-gift preference.');
    } else if (id === 'special') {
      if (hcdSet(a, 'ask_ca_skilled_nursing') === 'yes' && !a.caSkilledNursing) e.push('Answer the skilled-nursing-facility question.');
      if (hcdSet(a, 'ask_ct_dmhas') === 'yes' && !a.ctDmhas) e.push('Answer the DMHAS facility question.');
      if (hcdSet(a, 'ask_ct_dds') === 'yes' && !a.ctDds) e.push('Answer the DDS facility question.');
      if (hcdSet(a, 'ask_ct_pregnancy') === 'yes' && !a.ctPregnancy) e.push('Answer the pregnancy question.');
      if (hcdSet(a, 'ask_az_unable_to_sign') === 'yes' && !a.azUnableToSign) e.push('Answer the signing-ability question.');
      if (hcdSet(a, 'ask_az_psych_admission') === 'yes' && !a.azPsychAdmission) e.push('Answer the psychiatric-admission question.');
      if (hcdSet(a, 'ask_az_funeral_authority') === 'yes' && !a.azFuneralAuthority) e.push('Answer the funeral-authority question.');
      if (hcdSet(a, 'ask_ne_second_physician') === 'yes' && !a.neSecondPhysician) e.push('Answer the second-physician question.');
      if (hcdSet(a, 'ask_oh_unconscious_anh') === 'yes' && !a.ohUnconsciousAnh) e.push('Answer the permanently-unconscious question.');
    } else if (id === 'signing') {
      if (!clean(a.signingCounty)) e.push('Choose the county where you’ll sign.');
      if (hcdSet(a, 'exec_choice') === 'yes' && !a.execRoute) e.push('Choose how you plan to sign.');
    }
    return e;
  }

  /* ---------- HIPAA AUTHORIZATION ---------- */
  var EMPTY_HIPAA = {
    state: '', ageOk: false, freeOk: false,
    name: '', dob: '', address: '', signingDate: '',
    recipients: [{ name: '', contact: '' }],
    agentName: '', agentAddress: '', agentContact: '', alt1Name: '', alt2Name: '',
    authPsych: '', psychRecipients: '', psychPurpose: '',
    authPart2: '', part2Recipients: '', part2Purpose: '', part2Expiration: '',
    authPart2Sud: '', part2SudRecipients: '', part2SudPurpose: '',
    authHivSti: '', authMentalHealth: '', authGenetic: '', geneticDescription: '',
    specialtyRecipients: '', specialtyPurpose: '',
    limitations: '',
    expirationType: '', expirationDate: '', expirationEvent: '', expirationText: '',
    signedByRep: '', repName: '', repAuthority: ''
  };
  var ROWS_HIPAA = { recipients: { name: '', contact: '' } };
  var HIPAA_CACHE = {}, HIPAA_FAIL = {}, HIPAA_PENDING = {};
  function hipaaSlug(n) { return String(n).toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''); }
  function hipaaLoad(name, done) {
    if (!name || HIPAA_CACHE[name] || HIPAA_FAIL[name]) { if (done) done(); return; }
    var have = (window.HIPAA_STATES || {})[name];
    if (have) { HIPAA_CACHE[name] = parseTemplate(have); if (done) done(); return; }
    if (HIPAA_PENDING[name]) { HIPAA_PENDING[name].push(done); return; }
    HIPAA_PENDING[name] = [done];
    var s = document.createElement('script');
    function fin() {
      var raw = (window.HIPAA_STATES || {})[name];
      if (raw) HIPAA_CACHE[name] = parseTemplate(raw); else HIPAA_FAIL[name] = true;
      var cbs = HIPAA_PENDING[name]; delete HIPAA_PENDING[name];
      cbs.forEach(function (f) { if (f) f(); });
    }
    s.src = 'will/hipaa/' + hipaaSlug(name) + '.js' + ASSET_V;
    s.onload = fin; s.onerror = fin;
    document.head.appendChild(s);
  }
  function hipaaSet(a, key) { var t = HIPAA_CACHE[a.state]; return t ? t.settings[key] : undefined; }
  function hipaaIsB(a) { return hipaaSet(a, 'format') === 'B'; }
  /* Maine and Massachusetts each ask one extra state-specific question (a separate HIV
     authorization with its own recipient and purpose) -- narrow enough that it isn't worth a
     settings flag of its own; see will/NOTES-ON-YOUR-HIPAA.txt. */
  function hipaaAskSpecialtyPurpose(a) { return a.state === 'Maine' || a.state === 'Massachusetts'; }
  var STEPS_HIPAA = [
    { id: 'start', label: 'Where you live' },
    { id: 'about', label: 'About you' },
    { id: 'recipients', label: 'Who can receive it' },
    { id: 'specialty', label: 'Specially protected records' },
    { id: 'expiration', label: 'How long it lasts' },
    { id: 'signing', label: 'Signing' },
    { id: 'review', label: 'Review and sign' }
  ];
  function buildVarsHipaa(a, states, settings) {
    var v = {}, st = states.map[a.state] || null;
    v.name = clean(a.name); v.name_caps = v.name.toUpperCase();
    v.dob = longDate(a.dob) || clean(a.dob); v.address = clean(a.address);
    v.state = st ? st.name : '';
    v.recipients = (a.recipients || []).map(function (r) {
      var contact = clean(r.contact);
      return { recip_name: clean(r.name), recip_contact: contact, recip_has_contact: !!contact };
    }).filter(function (r) { return r.recip_name; });
    v.agent_name = clean(a.agentName); v.agent_address = clean(a.agentAddress); v.agent_contact = clean(a.agentContact);
    v.alt1_name = clean(a.alt1Name); v.has_alt1 = !!v.alt1_name;
    v.alt2_name = clean(a.alt2Name); v.has_alt2 = !!v.alt2_name;
    v.authorize_psychotherapy = a.authPsych === 'yes';
    v.psych_recipients = clean(a.psychRecipients); v.psych_purpose = clean(a.psychPurpose);
    v.authorize_part2 = a.authPart2 === 'yes';
    v.part2_recipients = clean(a.part2Recipients); v.part2_purpose = clean(a.part2Purpose); v.part2_expiration = clean(a.part2Expiration);
    v.authorize_part2_sud_notes = a.authPart2Sud === 'yes';
    v.part2_sud_recipients = clean(a.part2SudRecipients); v.part2_sud_purpose = clean(a.part2SudPurpose);
    v.authorize_hiv_sti = a.authHivSti === 'yes';
    v.authorize_mental_health = a.authMentalHealth === 'yes';
    v.authorize_genetic = a.authGenetic === 'yes'; v.genetic_description = clean(a.geneticDescription);
    v.specialty_recipients = clean(a.specialtyRecipients); v.specialty_purpose = clean(a.specialtyPurpose);
    v.limitations = clean(a.limitations);
    v.expiration_type = a.expirationType; v.expiration_date = a.expirationDate ? longDate(a.expirationDate) : '';
    v.expiration_event = clean(a.expirationEvent); v.expiration_text = clean(a.expirationText);
    /* the "format B" forms print one expiration line; fill it from the same choice the other forms use */
    if (!v.expiration_type && v.expiration_text) { v.expiration_type = 'EVENT'; v.expiration_event = v.expiration_text; }
    v.expiration_text = v.expiration_type === 'DATE' ? (v.expiration_date ? 'This authorization expires on ' + v.expiration_date + '.' : '')
      : v.expiration_type === 'EVENT' ? (v.expiration_event ? 'This authorization expires upon the following event: ' + v.expiration_event + '.' : '')
      : v.expiration_type === 'DEATH_PLUS_ADMINISTRATION' ? 'This authorization remains effective during my lifetime and after my death for so long as reasonably necessary to administer my estate, trust, health-care matters, insurance matters, claims, or other affairs for which disclosure is lawfully authorized, subject to any shorter period required by applicable law.'
      : v.expiration_text;
    v.signed_by_rep = a.signedByRep === 'yes'; v.rep_name = clean(a.repName); v.rep_authority = clean(a.repAuthority);
    return v;
  }
  var RENDER_HIPAA = {
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('First, where do you live?', 'A HIPAA authorization is governed by your state’s law as well as federal law, and a few states ask for more than HIPAA alone requires.') +
        field('State where you live', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        '<div class="checks">' +
        (ABOUT_OK ? '' : '<label class="check"><input type="checkbox" data-k="ageOk"' + (answers.ageOk ? ' checked' : '') + '><span>I am 18 or older.</span></label>' +
        '<label class="check"><input type="checkbox" data-k="freeOk"' + (answers.freeOk ? ' checked' : '') + '><span>I am making this authorization of my own free will.</span></label>') +
        '</div>';
    },
    about: function () {
      var h = stepHead('About you', 'This information identifies you on the document.') +
        field('Your full legal name', text('name', 'For example, Maria Elena Alvarez', { auto: 'off' }));
      if (hipaaIsB(answers)) {
        h += field('Date of birth', '<input class="input" type="date" data-k="dob" value="' + val(answers.dob) + '">') +
          field('Home address', textarea('address', 'Street, city, state, ZIP'));
      }
      return h;
    },
    recipients: function () {
      if (hipaaIsB(answers)) {
        return stepHead('Who can receive your health information?', 'Your state’s document ties this authorization to your health care agent.') +
          field('Primary recipient / health care agent', text('agentName', '')) +
          field('Agent’s address', text('agentAddress', '')) +
          field('Agent’s phone or email', text('agentContact', '')) +
          field('Alternate recipient/agent (optional)', text('alt1Name', '')) +
          field('Second alternate recipient/agent (optional)', text('alt2Name', ''));
      }
      var rows = '<div class="rowset">' + answers.recipients.map(function (r, i) {
        return '<div class="rowitem two">' +
          '<input class="input" data-list="recipients" data-i="' + i + '" data-f="name" value="' + val(r.name) + '" placeholder="Name, or a class such as ‘my physicians’" aria-label="Recipient ' + (i + 1) + ' name">' +
          '<input class="input" data-list="recipients" data-i="' + i + '" data-f="contact" value="' + val(r.contact) + '" placeholder="Contact information (optional)" aria-label="Recipient ' + (i + 1) + ' contact">' +
          rm('recipients', i, 'recipient ' + (i + 1), answers.recipients.length > 1) + '</div>';
      }).join('') + '</div>';
      return stepHead('Who can receive your health information?', 'List every person, or class of people (such as “my adult children”), you want authorized to receive it.') +
        field('Recipients', rows + addBtn('recipients', '+ Add another recipient'));
    },
    specialty: function () {
      if (hipaaIsB(answers)) {
        return stepHead('Any limits on this authorization?', 'Your state’s document leaves this open-ended. If left blank, the authorization is as broad as the law allows.') +
          field('Limitations (optional)', textarea('limitations', 'For example: does not include psychotherapy notes'));
      }
      var h = stepHead('A few specially protected kinds of records', 'Federal and state law treat these as more sensitive, so HIPAA requires a separate, specific authorization for each one you want included.') +
        field('Include psychotherapy notes?', pills('authPsych', [['yes', 'Yes'], ['no', 'No']], true));
      if (answers.authPsych === 'yes') h += field('Recipient(s) for psychotherapy notes', text('psychRecipients', '')) + field('Purpose', text('psychPurpose', ''));
      h += field('Include substance use disorder records (42 C.F.R. Part 2)?', pills('authPart2', [['yes', 'Yes'], ['no', 'No']], true));
      if (answers.authPart2 === 'yes') {
        h += field('Recipient(s) or class of recipients', text('part2Recipients', '')) +
          field('Purpose', text('part2Purpose', '')) +
          field('Expiration date or event (optional)', text('part2Expiration', '')) +
          field('Also include separate SUD counseling notes?', pills('authPart2Sud', [['yes', 'Yes'], ['no', 'No']], true));
        if (answers.authPart2Sud === 'yes') h += field('Recipient(s) for SUD counseling notes', text('part2SudRecipients', '')) + field('Purpose', text('part2SudPurpose', ''));
      }
      if (hipaaSet(answers, 'ask_hiv_sti') === 'yes') {
        h += field('Include HIV or sexually transmitted infection records?', pills('authHivSti', [['yes', 'Yes'], ['no', 'No']], true));
        if (answers.authHivSti === 'yes' && hipaaAskSpecialtyPurpose(answers)) {
          h += field('Recipient(s) for this specific HIV authorization', text('specialtyRecipients', '')) + field('Purpose', text('specialtyPurpose', ''));
        }
      }
      if (hipaaSet(answers, 'ask_mental_health') === 'yes') h += field('Include mental health records?', pills('authMentalHealth', [['yes', 'Yes'], ['no', 'No']], true));
      if (hipaaSet(answers, 'ask_genetic') === 'yes') {
        h += field('Include genetic information?', pills('authGenetic', [['yes', 'Yes'], ['no', 'No']], true));
        if (answers.authGenetic === 'yes') h += field('Describe the genetic information', text('geneticDescription', ''));
      }
      return h;
    },
    expiration: function () {
      /* every state now asks the same required question (19 Oct 2026): federal law requires a HIPAA
         authorization to state an expiration date or event (45 C.F.R. 164.508(c)(1)(v)); the 21 "format B" states
         used to make it optional. An older answer typed into expirationText counts as the event. */
      if (!answers.expirationType && clean(answers.expirationText)) { answers.expirationType = 'EVENT'; answers.expirationEvent = clean(answers.expirationText); }
      var h = stepHead('How long should this authorization last?', '') +
        field('Choose one', pills('expirationType', [
          ['DATE', 'Until a specific date'],
          ['EVENT', 'Until a specific event'],
          ['DEATH_PLUS_ADMINISTRATION', 'For my lifetime, and as long as needed to administer my affairs after I die']
        ], true));
      if (answers.expirationType === 'DATE') h += field('Expiration date', '<input class="input" type="date" data-k="expirationDate" value="' + val(answers.expirationDate) + '">');
      if (answers.expirationType === 'EVENT') h += field('Expiration event', text('expirationEvent', 'For example: revocation of my health care directive'));
      return h;
    },
    signing: function () {
      return stepHead('Signing', '') +
        field('Will someone sign this on your behalf, as your legally authorized representative?', pills('signedByRep', [['yes', 'Yes'], ['no', 'No']], true)) +
        signDateField();   /* (Greg, 30 Nov 2026) */
      },
    review: function () {
      var v = buildVarsHipaa(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      return stepHead('Your HIPAA authorization is ready to review', 'Read every word. Then download the PDF, print it, and sign it — no witness or notary is required.') +
        '<div class="sum">' +
        row('State', esc(v.state), 'start') +
        row('Name', esc(v.name), 'about') +
        row('Recipients', hipaaIsB(answers) ? esc(v.agent_name) : v.recipients.map(function (r) { return esc(r.recip_name); }).join(', '), 'recipients') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateHipaa(id) {
    var a = answers, e = [], st = states.map[a.state];
    if (id === 'start') {
      if (!st) e.push('Choose your state.');
      else if (!st.supported) e.push(st.note || 'We can’t offer this document in that state yet.');
      if (!a.ageOk) e.push('Confirm that you are 18 or older.');
      if (!a.freeOk) e.push('Confirm that you are making this document of your own free will.');
    } else if (id === 'about') {
      if (clean(a.name).length < 2) e.push('Enter your full legal name.');
    } else if (id === 'recipients') {
      if (hipaaIsB(a)) { if (!clean(a.agentName)) e.push('Enter who should receive your health information.'); }
      else if (!(a.recipients || []).some(function (r) { return clean(r.name); })) e.push('Add at least one recipient.');
    } else if (id === 'specialty') {
      if (!hipaaIsB(a)) {
        if (a.authPsych === 'yes' && !clean(a.psychRecipients)) e.push('Enter who should receive your psychotherapy notes.');
        if (a.authPart2 === 'yes' && !clean(a.part2Recipients)) e.push('Enter who should receive your substance use disorder records.');
      }
    } else if (id === 'expiration') {
      if (true) {
        if (!a.expirationType && !clean(a.expirationText)) e.push('Choose how long this authorization should last.');
        if (a.expirationType === 'DATE' && !a.expirationDate) e.push('Enter the expiration date.');
        if (a.expirationType === 'EVENT' && !clean(a.expirationEvent)) e.push('Enter the expiration event.');
      }
    } else if (id === 'signing') {
      if (a.signedByRep === 'yes' && !clean(a.repName)) e.push('Enter the name of your legally authorized representative.');
    }
    return e;
  }

  /* ---------- REVOCABLE LIVING TRUST (single trustmaker) ---------- */
  var EMPTY_TRUST = {
    state: '', county: '', ageOk: false, freeOk: false,
    trustName: '', trustNameAuto: false, trustType: '', origTrustName: '', origTrustDate: '',
    name: '',
    maritalStatus: '', spouse: '', partner: '', revokeSpouse: '',
    children: [{ name: '' }],
    excluded: [{ name: '', relationship: '' }],
    trusteeMode: 'SUCCESSIVE', successors: [{ name: '' }], cotrustees: [{ name: '' }],
    poaReservedPowers: '',
    gifts: [{ description: '', to: '', beneficiary: '', contingent: 'DESCENDANTS', contingentName: '' }],
    residuary: [{ name: '', pct: '' }],
    assetRealProperty: '', realProperty: [{ address: '', ownership: '', countyState: '', deedReference: '' }],
    assetBank: '', bankAccounts: [{ institution: '', type: '', last4: '', ownership: '' }],
    assetBrokerage: '', brokerageAccounts: [{ institution: '', type: '', last4: '', ownership: '' }],
    assetBusiness: '', businessInterests: [{ name: '', interest: '', state: '', ownership: '' }],
    assetTangible: '',
    signingCounty: '', signingDate: ''
  };
  var ROWS_TRUST = {
    children: { name: '' }, excluded: { name: '', relationship: '' },
    successors: { name: '' }, cotrustees: { name: '' },
    gifts: { description: '', to: '', beneficiary: '', contingent: 'DESCENDANTS', contingentName: '' },
    residuary: { name: '', pct: '' },
    realProperty: { address: '', ownership: '', countyState: '', deedReference: '' },
    bankAccounts: { institution: '', type: '', last4: '', ownership: '' },
    brokerageAccounts: { institution: '', type: '', last4: '', ownership: '' },
    businessInterests: { name: '', interest: '', state: '', ownership: '' }
  };
  function trustSlug(n) { return String(n).toUpperCase().replace(/\s+/g, '_').replace(/_OF_/g, '_'); }
  var TRUST_WITNESS_STATES = { Florida: true, Delaware: true };
  var STEPS_TRUST = [
    { id: 'start', label: 'Where you live' },
    { id: 'about', label: 'About you' },
    { id: 'family', label: 'Family' },
    { id: 'trustee', label: 'Successor trustee' },
    { id: 'gifts', label: 'Specific gifts' },
    { id: 'pets', label: 'Pets' },
    { id: 'residuary', label: 'Everything else' },
    { id: 'assets', label: 'Trust property' },
    { id: 'signing', label: 'Signing' },
    { id: 'review', label: 'Review and sign' }
  ];
  function buildVarsTrust(a, states, settings) {
    var v = {}, st = states.map[a.state] || null;
    v.name = clean(a.name); v.name_caps = v.name.toUpperCase();
    v.state = st ? st.name : '';
    /* the document text adds its own "County"/"Parish" word around this -- strip a trailing one
       off if someone typed it themselves (e.g. "Orleans Parish"), so it doesn't double up */
    v.county = clean(a.signingCounty).replace(/\s+(county|parish)$/i, '');
    v.signing_date = a.signingDate ? longDate(a.signingDate) : '';
    v.signing_state = v.state ? trustSlug(v.state) : '';
    v.trust_name = capThe(clean(a.trustName)) || (a.trustType === 'RESTATEMENT' ? '' : defaultTrustName(a, 'trust'));
    /* the title line already says "TRUST AGREEMENT FOR" -- add "THE" only when the name someone
       typed doesn't already start with it themselves (e.g. "The Smith Family Trust"), so the title
       never reads "...FOR THE THE Smith..." and never reads "...FOR Smith..." either */
    v.trust_starts_with_the = /^the\s/i.test(v.trust_name) ? 'YES' : 'NO';
    v.trust_type = a.trustType === 'RESTATEMENT' ? 'RESTATEMENT' : 'NEW';
    v.orig_trust_name = capThe(clean(a.trustName)); v.orig_trust_date = a.origTrustDate ? longDate(a.origTrustDate) : '';
    v.title_line = trustTitle(kindKey === 'trustjoint' ? [v.name1, v.name2] : [v.name], v.trust_name, v.trust_type === 'RESTATEMENT' ? v.orig_trust_date : v.signing_date, v.trust_type === 'RESTATEMENT' ? v.signing_date : '');
    v.marital_status = a.maritalStatus === 'MARRIED' ? 'MARRIED' : (a.maritalStatus === 'PARTNER' ? 'PARTNER' : 'UNMARRIED');
    v.spouse = clean(a.spouse); v.partner = clean(a.partner);
    v.is_married = v.marital_status !== 'UNMARRIED'; v.revoke_spouse = a.revokeSpouse !== 'no';
    var paired = v.marital_status !== 'UNMARRIED';
    var kidsAll = (a.children || []).map(function (c) { return { name: clean(c.name), rel: paired ? (c.rel || '') : 'both' }; }).filter(function (c) { return c.name; });
    v.children = kidsAll.filter(function (c) { return c.rel !== 'spouse'; }).map(function (c) { return { child: c.name + (c.rel === 'mine' ? ' (the Trustmaker\u2019s child from a prior relationship)' : '') }; });
    v.has_children = v.children.length > 0;
    v.stepchildren = kidsAll.filter(function (c) { return c.rel === 'spouse'; }).map(function (c) { return { stepchild: c.name }; });
    v.has_stepchildren = v.stepchildren.length > 0;
    v.excluded = (a.excluded || []).map(function (x) { return { excluded_name: clean(x.name), excluded_relationship: clean(x.relationship) }; }).filter(function (x) { return x.excluded_name; });
    v.has_excluded = v.excluded.length > 0;
    if (planOf(a) && planOf(a) !== 'trust') a = withPlan(a, 'co');
    v.trustee_mode = a.trusteeMode === 'COTRUSTEES' ? 'COTRUSTEES' : 'SUCCESSIVE';
    v.is_cotrustees = v.trustee_mode === 'COTRUSTEES';
    v.successors = (a.successors || []).map(function (s) { return { successor: clean(s.name) }; }).filter(function (s) { return s.successor; });
    v.cotrustees = (a.cotrustees || []).map(function (s) { return { cotrustee: clean(s.name) }; }).filter(function (s) { return s.cotrustee; });
    trusteeVars(a, v);
    /* POWERS OF ATTORNEY AND THE TRUST (18 Oct 2026, Greg): the question "should your power-of-attorney agent be able to
       amend, revoke, or restate this trust?" was removed from the trust (and the matching one from the power of attorney):
       most people can't answer it. The trust says only that no one else may exercise the reserved powers except as
       applicable law permits; the power of attorney grants no trust powers. */
    v.poa_reserved_powers = false;
    v.gifts = (a.gifts || []).map(function (g) {
      return {
        gift_description: clean(g.description), gift_beneficiary: clean(g.beneficiary), gift_entity: giftEntity(g), gift_to_trust: g.to === 'TRUST',
        gift_charity: g.to === 'CHARITY', gift_contingent: giftEntity(g) ? 'LAPSE' : (g.contingent || 'DESCENDANTS'), gift_contingent_name: clean(g.contingentName)
      };
    }).filter(function (g) { return g.gift_description && g.gift_beneficiary; });
    if (a.wantsGifts === 'no') v.gifts = [];
    v.has_gifts = v.gifts.length > 0;
    v.gifts_to_trust = v.gifts.some(function (g) { return g.gift_to_trust; });
    v.residuary = (a.residuary || []).map(function (r) {
      var ty = resType(r);
      return { residuary_name: clean(r.name), residuary_pct: clean(String(r.pct || '').replace(/[^\d.]/g, '')), residuary_type: ty,
        residuary_ongoing: ty === 'ONGOING', residuary_snt: ty === 'SNT', residuary_person: ty === 'PERSON' || ty === 'ONGOING' || ty === '',
        residuary_age1: ageWords(r.age1), residuary_age2: ageWords(r.age2), residuary_age3: ageWords(r.age3), residuary_ages_phrase: ty === 'ONGOING' ? btAgesPhrase(r) : '', residuary_ages_list: btAges(r),
        residuary_snt_date: r.sntDate ? longDate(r.sntDate) : '', residuary_snt_for: clean(r.sntFor) };
    }).filter(function (r) { return r.residuary_name; });
    btFlags(v, a.residuary || []);
    trustGiftFlags(v, (a.wantsGifts === 'no' ? [] : [].concat(a.gifts || [], jointGiftList(a))).map(function (g) { return g.beneficiary; })
      .concat((a.wantsGifts === 'no' ? [] : [].concat(a.gifts || [], jointGiftList(a))).map(function (g) { return g.contingentName; }),
        v.residuary.filter(function (r) { return r.residuary_type === 'SNT' || r.residuary_type === 'TRUST'; }).map(function (r) { return r.residuary_name; })));
    if (v.gifts_to_trust) v.has_trust_gift = true;
    /* the "Gifts to Charitable Organizations" article prints only when something goes to a charity (Greg, 12 Oct 2026) */
    v.has_charity = (a.wantsGifts === 'no' ? [] : [].concat(a.gifts || [], jointGiftList(a))).some(function (g) { return clean(g.beneficiary) && (g.to === 'CHARITY' || g.contingent === 'CHARITY'); }) ||
      v.residuary.some(function (r) { return r.residuary_type === 'CHARITY'; });
    /* a beneficiary typed as an existing special needs trust or another existing trust turns on those sections */
    if (v.residuary.some(function (r) { return r.residuary_snt; })) { v.has_snt_gift = true; v.has_trust_gift = true; }
    if (v.residuary.some(function (r) { return r.residuary_type === 'TRUST'; })) v.has_trust_gift = true;
    v.has_beneficiary_trust = BLANK || v.residuary.some(function (r) { return r.residuary_ongoing; });
    v.asset_real_property = a.assetRealProperty === 'yes';
    v.real_property = (a.realProperty || []).map(function (p) {
      return { real_property_address: clean(p.address), real_property_ownership: clean(p.ownership), real_property_county_state: clean(p.countyState), real_property_deed_reference: clean(p.deedReference) };
    }).filter(function (p) { return p.real_property_address; });
    v.asset_bank = a.assetBank === 'yes';
    v.bank_accounts = (a.bankAccounts || []).map(function (p) {
      return { bank_institution: clean(p.institution), bank_type: clean(p.type), bank_last4: clean(p.last4), bank_ownership: clean(p.ownership) };
    }).filter(function (p) { return p.bank_institution; });
    v.asset_brokerage = a.assetBrokerage === 'yes';
    v.brokerage_accounts = (a.brokerageAccounts || []).map(function (p) {
      return { brokerage_institution: clean(p.institution), brokerage_type: clean(p.type), brokerage_last4: clean(p.last4), brokerage_ownership: clean(p.ownership) };
    }).filter(function (p) { return p.brokerage_institution; });
    v.asset_business = a.assetBusiness === 'yes';
    v.business_interests = (a.businessInterests || []).map(function (p) {
      return { business_name: clean(p.name), business_interest: clean(p.interest), business_state: clean(p.state), business_ownership: clean(p.ownership) };
    }).filter(function (p) { return p.business_name; });
    v.asset_tangible = true;   /* household goods are always listed on Schedule A */
    v.has_witness = !!TRUST_WITNESS_STATES[v.state];
    v.state_note = st ? st.note : '';
    petVars(a, v);
    return v;
  }
  var GIFT_CONTINGENT_LABELS = { DESCENDANTS: 'To that beneficiary’s descendants', NAMED: 'To another named person', CHARITY: 'To a charity', LAPSE: 'Becomes part of everything else' };
  /* the trusts' "Who gets everything else?" rows: each beneficiary's type, name and share, plus the ages for an ongoing
     trust or the details of a special needs trust (single and joint trust share this) */
  function residuaryRows() {
      var ageOpts = function (cur) { return '<option value="">Age</option>' + BT_AGES.map(function (n) { return '<option value="' + n + '"' + (String(cur) === String(n) ? ' selected' : '') + '>' + n + '</option>'; }).join(''); };
    return field('Beneficiaries', '<div class="rowset">' + answers.residuary.map(function (r, i) {
          if (!r.type && clean(r.name)) r.type = resType(r);
          var ty = r.type || '';
          var sel = '<select class="input" data-list="residuary" data-i="' + i + '" data-f="type" data-rerender aria-label="Beneficiary ' + (i + 1) + ' is">' +
            '<option value="">Who is this?</option>' + RES_TYPES.map(function (o) { return '<option value="' + o[0] + '"' + (ty === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>';
          var extra = '';
          if (ty === 'ONGOING') {
            extra = btAgesHtml('residuary', r, i, 'your trustee');
          } else if (ty === 'SNT') {
            extra = '<div class="bt-ages"><span class="cont-l">Who the trust is for</span><input class="input" data-list="residuary" data-i="' + i + '" data-f="sntFor" value="' + val(r.sntFor) + '" placeholder="Full name" aria-label="Who the special needs trust is for">' +
              '<span class="cont-l">The trust\u2019s date <em>(optional)</em></span><input class="input" type="date" data-list="residuary" data-i="' + i + '" data-f="sntDate" value="' + val(r.sntDate) + '" aria-label="Date of the special needs trust">' +
              '<span class="hint">If that trust no longer exists when the share is paid, it\u2019s held for the same person in a backup supplemental needs trust. The existing trust isn\u2019t changed.</span></div>';
          }
          return '<div class="resrow">' + sel +
            '<div class="rowitem two"><input class="input" data-list="residuary" data-i="' + i + '" data-f="name" value="' + val(r.name) + '" placeholder="' + esc(RES_PH[ty] || 'Full name') + '">' +
            '<span class="pct"><input class="input" data-list="residuary" data-i="' + i + '" data-f="pct" value="' + val(r.pct) + '" placeholder="50" inputmode="decimal" aria-label="Share ' + (i + 1) + ' percent"><b>%</b></span>' +
            rm('residuary', i, 'beneficiary ' + (i + 1), answers.residuary.length > 1) + '</div>' + extra + '</div>';
        }).join('') + '</div>' + addBtn('residuary', '+ Add another'), 'Percentages should add up to 100%.');
  }
  /* the extra lines under a beneficiary: three ages for an ongoing trust, or who/when for a special needs trust */
  function resExtra(listKey, r, i) {
    var ageOpts = function (cur) { return '<option value="">Age</option>' + BT_AGES.map(function (n) { return '<option value="' + n + '"' + (String(cur) === String(n) ? ' selected' : '') + '>' + n + '</option>'; }).join(''); };
    if (r.type === 'ONGOING') return btAgesHtml(listKey, r, i, listKey === 'beneficiaries' ? 'your personal representative, as trustee,' : 'your trustee');
    if (r.type === 'SNT') return '<div class="bt-ages"><span class="cont-l">Who the trust is for</span><input class="input" data-list="' + listKey + '" data-i="' + i + '" data-f="sntFor" value="' + val(r.sntFor) + '" placeholder="Full name" aria-label="Who the special needs trust is for">' +
      '<span class="cont-l">The trust\u2019s date <em>(optional)</em></span><input class="input" type="date" data-list="' + listKey + '" data-i="' + i + '" data-f="sntDate" value="' + val(r.sntDate) + '" aria-label="Date of the special needs trust">' +
      '<span class="hint">If that trust no longer exists when the share is paid, it\u2019s held for the same person in a backup supplemental needs trust. The existing trust isn\u2019t changed.</span></div>';
    return '';
  }
  function resTypeSelect(listKey, r, i) {
    var ty = r.type || '';
    return '<select class="input" data-list="' + listKey + '" data-i="' + i + '" data-f="type" data-rerender aria-label="Beneficiary ' + (i + 1) + ' is">' +
      '<option value="">Who is this?</option>' + RES_TYPES.map(function (o) { return '<option value="' + o[0] + '"' + (ty === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>';
  }
  function residuaryChecks(a, e, list) {
    /* the trusts: every beneficiary needs a share, and the shares must total exactly 100% (the will checks its own) */
    if (!list) {
      var named = (a.residuary || []).filter(function (r) { return clean(r.name) || clean(r.pct); });
      var tot = named.reduce(function (s, r) { return s + (parseFloat(String(r.pct).replace(/[^\d.]/g, '')) || 0); }, 0);
      if (named.some(function (r) { return !clean(r.name) || !(parseFloat(String(r.pct).replace(/[^\d.]/g, '')) > 0); })) e.push('Each beneficiary needs a name and a share.');
      else if (named.length && Math.abs(tot - 100) > 0.05) e.push('The shares add up to ' + fmtShare(tot) + '%. They must add up to 100%.');
    }
    (list || a.residuary || []).forEach(function (r) {
      if (!clean(r.name)) return;
      var who = clean(r.name);
      if (!r.type) e.push('Choose who or what ' + who + ' is (a person, an ongoing trust, a special needs trust, a charity or another trust).');
      if (r.type === 'ONGOING') {
        var ages = btAges(r).map(function (x) { return parseInt(x, 10) || 0; });
        if (ages.some(function (x) { return !x; })) e.push(ages.length === 1 ? 'Choose the age for ' + who + '.' : 'Choose all ' + (ages.length === 2 ? 'two' : 'three') + ' ages for ' + who + '.');
        else if (ages.some(function (x, k) { return k > 0 && x <= ages[k - 1]; })) e.push('For ' + who + ', each age must be later than the one before.');
      }
      if (r.type === 'SNT' && !clean(r.sntFor)) e.push('Enter who the special needs trust ' + who + ' is for.');
    });
  }
  var RENDER_TRUST = {
    pets: function () { return petsScreen(); },
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('First, where do you live?', 'This is the state whose law will govern your trust, and where you’ll sign it.' + (answers.state ? ' In ' + answers.state + ', you’ll sign it in front of a notary' + (TRUST_WITNESS_STATES[answers.state] ? ' and two witnesses.' : '.') : '')) +
        field('State', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        field('Is this a brand-new trust, or a restatement of one you already signed?', pills('trustType', [['NEW', 'A new trust'], ['RESTATEMENT', 'A restatement']], true)) +
        /* a restatement keeps the original trust's name: that is the only name asked for */
        (answers.trustType === 'RESTATEMENT' ?
          field('Name of your original trust', text('trustName', ''), 'Type it exactly as it appears on your trust, starting with \u201cThe\u201d (for example, \u201cThe Alvarez Family Trust\u201d) if your trust\u2019s name begins that way.') + field('Date your original trust was signed', '<input class="input" type="date" data-k="origTrustDate" value="' + val(answers.origTrustDate) + '">') :
          '') +
        '<div class="checks">' +
        (ABOUT_OK ? '' : '<label class="check"><input type="checkbox" data-k="ageOk"' + (answers.ageOk ? ' checked' : '') + '><span>I am 18 or older.</span></label>' +
        '<label class="check"><input type="checkbox" data-k="freeOk"' + (answers.freeOk ? ' checked' : '') + '><span>I am creating this trust of my own free will.</span></label>') +
        '</div>';
    },
    about: function () {
      return stepHead('About you', 'You’re the Trustmaker — the person creating the trust.') +
        field('Your full legal name', text('name', 'For example, Maria Elena Alvarez', { auto: 'off' })) +
        field('County where you live', countySelect('county'), 'Your other documents use this too, so you won’t be asked again.') +
        trustNameQ(false);
    },
    family: function () {
      var h = stepHead('Your family', '') +
        field('Marital status', pills('maritalStatus', [['UNMARRIED', 'Unmarried'], ['MARRIED', 'Married'], ['PARTNER', 'Registered domestic partner']], true));
      if (answers.maritalStatus === 'MARRIED') h += field('Spouse’s full name', text('spouse', ''));
      if (answers.maritalStatus === 'PARTNER') h += field('Partner’s full name', text('partner', ''));
      if (answers.maritalStatus === 'MARRIED' || answers.maritalStatus === 'PARTNER') h += revokeQ('trust');
      /* married or partnered: ask whose child each one is, so a stepchild is named as a stepchild */
      var paired = answers.maritalStatus === 'MARRIED' || answers.maritalStatus === 'PARTNER';
      var krows = '<div class="rowset">' + answers.children.map(function (c, i) {
        return '<div class="rowitem"><input class="input" data-list="children" data-i="' + i + '" data-f="name" value="' + val(c.name) + '" placeholder="Child ' + (i + 1) + ' full name" aria-label="Child ' + (i + 1) + '">' +
          (paired ? relSelect('children', i, c.rel, CHILD_REL_TRUST) : '') +
          rm('children', i, 'child ' + (i + 1), answers.children.length > 0) + '</div>';
      }).join('') + '</div>';
      h += field('Children', krows + addBtn('children', '+ Add a child'), 'Leave blank if you have no children.' + (paired ? ' Include your spouse\u2019s or partner\u2019s children from a prior relationship, and choose \u201cOnly my spouse\u2019s or partner\u2019s\u201d for them.' : ''));
      h += field('Anyone you want to intentionally exclude? (optional)', '<div class="rowset">' + answers.excluded.map(function (x, i) {
        return '<div class="rowitem two"><input class="input" data-list="excluded" data-i="' + i + '" data-f="name" value="' + val(x.name) + '" placeholder="Full name">' +
          '<input class="input" data-list="excluded" data-i="' + i + '" data-f="relationship" value="' + val(x.relationship) + '" placeholder="Relationship">' +
          rm('excluded', i, 'excluded person ' + (i + 1), answers.excluded.length > 1) + '</div>';
      }).join('') + '</div>' + addBtn('excluded', '+ Add another'));
      return h;
    },
    trustee: function () {
      return stepHead('Who should manage your trust if you can’t?', 'Your successor trustee takes over if you resign, become incapacitated, or die. You are the initial Trustee.') + trusteeFields();
    },
    gifts: function () {
      if (!answers.wantsGifts && (answers.gifts || []).some(function (g) { return clean(g.description) || clean(g.beneficiary); })) answers.wantsGifts = 'yes';
      var h = stepHead('Do you want to leave any specific gifts?', 'For example, jewelry, a car, or a sum of money to a specific person, before everything else is divided. You can skip this.') +
        pills('wantsGifts', [['yes', 'Yes, add a gift'], ['no', 'No, skip this']], true);
      if (answers.wantsGifts !== 'yes') return h;
      h += field('Gifts', '<div class="rowset">' + answers.gifts.map(function (g, i) {
          return '<div class="rowitem two"><input class="input" data-list="gifts" data-i="' + i + '" data-f="description" value="' + val(g.description) + '" placeholder="What (e.g., $5,000, or my piano)">' +
            giftToSelect('gifts', i, g.to) +
            '<input class="input" data-list="gifts" data-i="' + i + '" data-f="beneficiary" value="' + val(g.beneficiary) + '" placeholder="' + esc(giftToPh(g.to)) + '">' +
            rm('gifts', i, 'gift ' + (i + 1), answers.gifts.length > 1) + '</div>';
        }).join('') + '</div>' + addBtn('gifts', '+ Add another gift'), 'If a person you give a gift to doesn\u2019t survive you, the gift goes to that person\u2019s descendants. A gift to a charity goes to the organization that carries on its work if it has merged or changed its name, or, if it no longer exists, to a charity with a similar purpose that your trustee chooses. A gift to an existing trust that no longer exists becomes part of what\u2019s left for your final beneficiaries.');
      h += '<p class="hint"><strong>Firearms.</strong> Leaving firearms to someone is subject to federal and state law. Items regulated under the federal National Firearms Act (such as suppressors and short-barreled rifles) have special transfer rules, and some people hold them in a separate firearms trust. Rules on transferring other firearms differ from state to state. If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.</p>';
      return h;
    },
    residuary: function () {
      return stepHead('Who gets everything else?', 'After you die and any specific gifts are made, this is how the rest of your trust is divided. For each beneficiary, choose who or what it is, then the share. If a person dies before you, their share goes to their descendants, or if none, to the others on this list.' + ((answers.maritalStatus === 'MARRIED' || answers.maritalStatus === 'PARTNER') ? ' This trust is yours alone: your spouse or partner receives something from it only if you name them here or in a specific gift.' : '')) +
        residuaryRows();
    },
    assets: function () {
      function assetBlock(flagKey, label, listKey, cols, ph) {
        var h = field(label, pills(flagKey, [['yes', 'Yes'], ['no', 'No']], true));
        if (answers[flagKey] === 'yes') {
          h += '<div class="rowset">' + answers[listKey].map(function (row, i) {
            /* one labeled box per line, so each answer stays identifiable after the example text disappears */
            return '<div class="rowitem fields">' + cols.map(function (c) {
              return '<label class="af"><span>' + c.lab + '</span><input class="input" data-list="' + listKey + '" data-i="' + i + '" data-f="' + c.f + '" value="' + val(row[c.f]) + '" placeholder="' + c.ph + '"></label>';
            }).join('') + rm(listKey, i, label.toLowerCase() + ' ' + (i + 1), answers[listKey].length > 1) + '</div>';
          }).join('') + '</div>' + addBtn(listKey, '+ Add another');
        }
        return h;
      }
      return stepHead('What are you funding your trust with?', 'This becomes Schedule A, your trust’s property list. You can also transfer property to your trust later — listing it here doesn’t replace a deed or account-retitling.') +
        assetBlock('assetRealProperty', 'Real estate', 'realProperty', [{ f: 'address', lab: 'Property address', ph: '' }, { f: 'ownership', lab: 'Ownership', ph: 'e.g., sole owner' }, { f: 'countyState', lab: 'County and state', ph: 'e.g., Maricopa County, Arizona' }, { f: 'deedReference', lab: 'Description (optional)', ph: 'e.g., personal residence, or a parcel number' }]) +
        assetBlock('assetBank', 'Bank or credit union accounts', 'bankAccounts', [{ f: 'institution', lab: 'Bank or company', ph: '' }, { f: 'type', lab: 'Account type', ph: 'e.g., checking or savings' }, { f: 'last4', lab: 'Last 4 digits only', ph: 'never the full number' }, { f: 'ownership', lab: 'Ownership', ph: 'e.g., sole owner' }]) +
        assetBlock('assetBrokerage', 'Investment or brokerage accounts', 'brokerageAccounts', [{ f: 'institution', lab: 'Bank or company', ph: '' }, { f: 'type', lab: 'Account type', ph: 'e.g., individual brokerage' }, { f: 'last4', lab: 'Last 4 digits only', ph: 'never the full number' }, { f: 'ownership', lab: 'Ownership', ph: 'e.g., sole owner' }]) +
        assetBlock('assetBusiness', 'Business interests', 'businessInterests', [{ f: 'name', lab: 'Business name', ph: '' }, { f: 'interest', lab: 'Your interest', ph: 'e.g., 50% member' }, { f: 'state', lab: 'State where it was formed', ph: '' }, { f: 'ownership', lab: 'Ownership', ph: 'e.g., sole owner' }]) +
        '<p class="hint"><strong>Household goods and other tangible personal property</strong> (furniture, jewelry, art, and similar belongings) are always included in Schedule A as a group.</p>';
    },
    signing: function () {
      return stepHead('Signing', '') +
        signCountyField('') +
        signDateField('If you do know the date you\u2019ll sign in front of the notary, enter it and sign on that date. It becomes your trust\u2019s date, and your Certification of Trust, Assignment, Schedule A and pour-over will use it too. If you leave it blank, write the same date by hand on all of them when you sign.');
    },
    review: function () {
      var v = buildVarsTrust(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      return stepHead('Your trust is ready to review', 'Read every word. Then download the PDF, print it, and follow your signing steps.') +
        '<div class="sum">' +
        row('Trust name', esc(v.trust_name), answers.trustType === 'RESTATEMENT' ? 'start' : 'about') +
        row('State', esc(v.state), 'start') +
        row('Trustmaker', esc(v.name), 'about') +
        row('Successor trustee', v.is_cotrustees ? 'Together' + (v.cotrustee_separate ? ' (each may act alone)' : '') + ': ' + v.cotrustees.map(function (c) { return esc(c.cotrustee); }).join(', ') + (v.has_backup_trustees ? '<br>Backup(s): ' + v.backup_trustees.map(function (b) { return esc(b.backup_trustee); }).join(', ') : '') : v.successors.map(function (s) { return esc(s.successor); }).join(', then '), 'trustee') +
        (v.has_gifts ? row('Specific gifts', v.gifts.map(function (g) { return esc(g.gift_description) + ' to ' + esc(g.gift_beneficiary); }).join('<br>'), 'gifts') : '') +
        row('Beneficiaries', v.residuary.map(function (r) {
          var how = r.residuary_ongoing ? ', in an ongoing trust: ' + r.residuary_ages_list.map(function (x) { return x || '?'; }).join(', ')
            : r.residuary_snt ? ', special needs trust for ' + esc(r.residuary_snt_for) : '';
          return esc(r.residuary_name) + (r.residuary_pct ? ' (' + esc(r.residuary_pct) + '%' + how + ')' : '');
        }).join('<br>'), 'residuary') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your trust</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateTrust(id) {
    var a = answers, e = [], st = states.map[a.state];
    if (id === 'start') {
      if (!st) e.push('Choose your state.');
      else if (!st.supported) e.push(st.note || 'We can’t offer a trust in that state yet.');
      /* no preset answer (Greg, 28 Nov 2026): with "A new trust" preset, a package skipped this whole screen
         (the state carries over), so a customer wanting a restatement never saw the choice */
      if (!a.trustType) e.push('Tell us whether this is a new trust or a restatement of one you already signed.');
      if (a.trustType === 'RESTATEMENT' && !clean(a.trustName)) e.push('Enter the name of your original trust.');
      if (a.trustType === 'RESTATEMENT') {
        if (!a.origTrustDate) e.push('Enter the date your original trust was signed.');
      }
      if (!a.ageOk) e.push('Confirm that you are 18 or older.');
      if (!a.freeOk) e.push('Confirm that you are creating this trust of your own free will.');
    } else if (id === 'about') {
      if (clean(a.name).length < 2) e.push('Enter your full legal name.');
      trustNameErrors(a, e);
    } else if (id === 'family') {
      if (!a.maritalStatus) e.push('Choose your marital status.');
      if (a.maritalStatus === 'MARRIED' && !clean(a.spouse)) e.push('Enter your spouse’s name.');
      if (a.maritalStatus === 'PARTNER' && !clean(a.partner)) e.push('Enter your partner’s name.');
      if ((a.maritalStatus === 'MARRIED' || a.maritalStatus === 'PARTNER') && (a.children || []).some(function (c) { return clean(c.name) && !c.rel; })) e.push('For each child, choose whose child they are.');
    } else if (id === 'trustee') {
      if (!clean(((a.successors || [])[0] || {}).name)) e.push('Enter the name of your successor trustee.');
      anotherErrors(a, e, 'successor trustee', true, (a.successors || []).slice(1).some(function (x) { return clean(x.name); }), (a.cotrustees || []).filter(function (x) { return clean(x.name); }).length);
    } else if (id === 'gifts') {
      if (!a.wantsGifts) e.push('Choose whether you want to leave any specific gifts.');
      else if (a.wantsGifts === 'yes') {
        var gs = (a.gifts || []).filter(function (g) { return clean(g.description) || clean(g.beneficiary); });
        if (!gs.length) e.push('Add at least one gift, or choose \u201cNo, skip this.\u201d');
        else if (gs.some(function (g) { return !clean(g.description) || !clean(g.beneficiary); })) e.push('Each gift needs both what it is and who receives it.');
        if (gs.length && giftTypeMissing(gs)) e.push(GIFT_TO_ERR);
      }
    } else if (id === 'pets') {
      petsErrors(a, e);
    } else if (id === 'residuary') {
      if (!(a.residuary || []).some(function (r) { return clean(r.name); })) e.push('Add at least one beneficiary for the rest of your trust.');
      residuaryChecks(a, e);
    } else if (id === 'signing') {
      if (!clean(a.signingCounty)) e.push('Enter the county where you’ll sign.');
    }
    return e;
  }

  /* ---------- REVOCABLE LIVING TRUST (joint -- married couple or domestic partners) ---------- */
  var EMPTY_TRUST_JOINT = {
    state: '', county: '', ageOk: false, freeOk: false,
    trustName: '', trustNameAuto: false, trustType: '', origTrustName: '', origTrustDate: '',
    name1: '', name2: '',
    maritalStatus: '',
    children: [{ name: '' }],
    excluded: [{ name: '', relationship: '' }],
    trusteeMode: 'SUCCESSIVE', successors: [{ name: '' }], cotrustees: [{ name: '' }],
    jointGifts: [{ description: '', to: '', beneficiary: '', when: '', contingent: 'DESCENDANTS', contingentName: '' }],
    firstDeathGifts: [], survivorDeathGifts: [],
    residuary: [{ name: '', pct: '' }],
    assetRealProperty: '', realProperty: [{ address: '', ownership: '', reference: '' }],
    assetBank: '', bankAccounts: [{ institution: '', type: '', last4: '', ownership: '' }],
    assetBrokerage: '', brokerageAccounts: [{ institution: '', type: '', last4: '', ownership: '' }],
    assetBusiness: '', businessInterests: [{ name: '', interest: '', ownership: '' }],
    assetTangible: '',
    signingCounty: '', signingDate: ''
  };
  var ROWS_TRUST_JOINT = {
    children: { name: '' }, excluded: { name: '', relationship: '' },
    successors: { name: '' }, cotrustees: { name: '' },
    jointGifts: { description: '', to: '', beneficiary: '', when: '', contingent: 'DESCENDANTS', contingentName: '' },
    firstDeathGifts: { description: '', beneficiary: '', contingent: 'DESCENDANTS', contingentName: '' },
    survivorDeathGifts: { description: '', beneficiary: '', contingent: 'DESCENDANTS', contingentName: '' },
    residuary: { name: '', pct: '' },
    realProperty: { address: '', ownership: '', reference: '' },
    bankAccounts: { institution: '', type: '', last4: '', ownership: '' },
    brokerageAccounts: { institution: '', type: '', last4: '', ownership: '' },
    businessInterests: { name: '', interest: '', ownership: '' }
  };
  var STEPS_TRUST_JOINT = [
    { id: 'start', label: 'Where you live' },
    { id: 'about', label: 'About you both' },
    { id: 'family', label: 'Family' },
    { id: 'trustee', label: 'Successor trustee' },
    { id: 'firstdeath', label: 'At the first death' },
    { id: 'gifts', label: 'Specific gifts' },
    { id: 'pets', label: 'Pets' },
    { id: 'residuary', label: 'Everything else' },
    { id: 'assets', label: 'Trust property' },
    { id: 'signing', label: 'Signing' },
    { id: 'review', label: 'Review and sign' }
  ];
  function buildVarsTrustJoint(a, states, settings) {
    var v = {}, st = states.map[a.state] || null;
    v.name1 = clean(a.name1); v.name2 = clean(a.name2);
    v.state = st ? st.name : '';
    /* the document text adds its own "County"/"Parish" word around this -- strip a trailing one
       off if someone typed it themselves (e.g. "Orleans Parish"), so it doesn't double up */
    v.county = clean(a.signingCounty).replace(/\s+(county|parish)$/i, '');
    v.signing_date = a.signingDate ? longDate(a.signingDate) : '';
    v.signing_state = v.state ? trustSlug(v.state) : '';
    v.is_joint = true;
    v.trust_name = capThe(clean(a.trustName)) || (a.trustType === 'RESTATEMENT' ? '' : defaultTrustName(a, 'trustjoint'));
    /* the title line already says "TRUST AGREEMENT FOR" -- add "THE" only when the name someone
       typed doesn't already start with it themselves (e.g. "The Smith Family Trust"), so the title
       never reads "...FOR THE THE Smith..." and never reads "...FOR Smith..." either */
    v.trust_starts_with_the = /^the\s/i.test(v.trust_name) ? 'YES' : 'NO';
    v.trust_type = a.trustType === 'RESTATEMENT' ? 'RESTATEMENT' : 'NEW';
    v.orig_trust_name = capThe(clean(a.trustName)); v.orig_trust_date = a.origTrustDate ? longDate(a.origTrustDate) : '';
    v.title_line = trustTitle(kindKey === 'trustjoint' ? [v.name1, v.name2] : [v.name], v.trust_name, v.trust_type === 'RESTATEMENT' ? v.orig_trust_date : v.signing_date, v.trust_type === 'RESTATEMENT' ? v.signing_date : '');
    v.marital_status = a.maritalStatus === 'PARTNER' ? 'PARTNER' : 'MARRIED';
    /* whose child: a child from a prior relationship is identified as the child of that Trustmaker only */
    v.children = (a.children || []).filter(function (c) { return clean(c.name); }).map(function (c) {
      var only = c.rel === 'p1' ? clean(a.name1) : (c.rel === 'p2' ? clean(a.name2) : '');
      return { child: clean(c.name) + (only ? ' (child of ' + only + ' only, from a prior relationship)' : '') };
    });
    v.has_one_parent_child = (a.children || []).some(function (c) { return clean(c.name) && (c.rel === 'p1' || c.rel === 'p2'); });
    v.has_children = v.children.length > 0;
    v.excluded = (a.excluded || []).map(function (x) { return { excluded_name: clean(x.name), excluded_relationship: clean(x.relationship) }; }).filter(function (x) { return x.excluded_name; });
    v.has_excluded = v.excluded.length > 0;
    if (planOf(a) && planOf(a) !== 'trust') a = withPlan(a, 'co');
    v.trustee_mode = a.trusteeMode === 'COTRUSTEES' ? 'COTRUSTEES' : 'SUCCESSIVE';
    v.is_cotrustees = v.trustee_mode === 'COTRUSTEES';
    v.successors = (a.successors || []).map(function (s) { return { successor: clean(s.name) }; }).filter(function (s) { return s.successor; });
    v.cotrustees = (a.cotrustees || []).map(function (s) { return { cotrustee: clean(s.name) }; }).filter(function (s) { return s.cotrustee; });
    trusteeVars(a, v);
    var jg = (a.wantsGifts === 'no' ? [] : jointGiftList(a)).map(function (g) {
      return { when: g.when || '', gift_description: clean(g.description), gift_beneficiary: clean(g.beneficiary), gift_entity: giftEntity(g), gift_to_trust: g.to === 'TRUST', gift_charity: g.to === 'CHARITY', gift_contingent: giftEntity(g) ? 'LAPSE' : (g.contingent || 'DESCENDANTS'), gift_contingent_name: clean(g.contingentName) };
    }).filter(function (g) { return g.gift_description && g.gift_beneficiary; });
    v.tm1_gifts = jg.filter(function (g) { return g.when === 'P1'; }); v.has_tm1_gifts = v.tm1_gifts.length > 0;
    v.tm2_gifts = jg.filter(function (g) { return g.when === 'P2'; }); v.has_tm2_gifts = v.tm2_gifts.length > 0;
    v.survivor_death_gifts = jg.filter(function (g) { return g.when === 'BOTH'; }); v.has_survivor_death_gifts = v.survivor_death_gifts.length > 0;
    v.has_first_death_gifts = v.has_tm1_gifts || v.has_tm2_gifts;
    v.gifts_to_trust = jg.some(function (g) { return g.gift_to_trust; });
    /* first death: the share of the one who died goes into a separate Family Trust, or stays in the Survivor's Trust */
    v.family_trust = a.firstDeathPlan !== 'SURVIVOR';
    v.has_any_gifts = v.has_first_death_gifts || v.has_survivor_death_gifts;
    v.residuary = (a.residuary || []).map(function (r) {
      var ty = resType(r);
      return { residuary_name: clean(r.name), residuary_pct: clean(String(r.pct || '').replace(/[^\d.]/g, '')), residuary_type: ty,
        residuary_ongoing: ty === 'ONGOING', residuary_snt: ty === 'SNT', residuary_person: ty === 'PERSON' || ty === 'ONGOING' || ty === '',
        residuary_age1: ageWords(r.age1), residuary_age2: ageWords(r.age2), residuary_age3: ageWords(r.age3), residuary_ages_phrase: ty === 'ONGOING' ? btAgesPhrase(r) : '', residuary_ages_list: btAges(r),
        residuary_snt_date: r.sntDate ? longDate(r.sntDate) : '', residuary_snt_for: clean(r.sntFor) };
    }).filter(function (r) { return r.residuary_name; });
    btFlags(v, a.residuary || []);
    trustGiftFlags(v, (a.wantsGifts === 'no' ? [] : [].concat(a.gifts || [], jointGiftList(a))).map(function (g) { return g.beneficiary; })
      .concat((a.wantsGifts === 'no' ? [] : [].concat(a.gifts || [], jointGiftList(a))).map(function (g) { return g.contingentName; }),
        v.residuary.filter(function (r) { return r.residuary_type === 'SNT' || r.residuary_type === 'TRUST'; }).map(function (r) { return r.residuary_name; })));
    if (v.gifts_to_trust) v.has_trust_gift = true;
    /* the "Gifts to Charitable Organizations" article prints only when something goes to a charity (Greg, 12 Oct 2026) */
    v.has_charity = (a.wantsGifts === 'no' ? [] : [].concat(a.gifts || [], jointGiftList(a))).some(function (g) { return clean(g.beneficiary) && (g.to === 'CHARITY' || g.contingent === 'CHARITY'); }) ||
      v.residuary.some(function (r) { return r.residuary_type === 'CHARITY'; });
    /* a beneficiary typed as an existing special needs trust or another existing trust turns on those sections */
    if (v.residuary.some(function (r) { return r.residuary_snt; })) { v.has_snt_gift = true; v.has_trust_gift = true; }
    if (v.residuary.some(function (r) { return r.residuary_type === 'TRUST'; })) v.has_trust_gift = true;
    v.has_beneficiary_trust = BLANK || v.residuary.some(function (r) { return r.residuary_ongoing; });
    v.asset_real_property = a.assetRealProperty === 'yes';
    v.real_property = (a.realProperty || []).map(function (p) {
      return { real_property_address: clean(p.address), real_property_reference: clean(p.reference), real_property_ownership: clean(p.ownership) };
    }).filter(function (p) { return p.real_property_address; });
    v.asset_bank = a.assetBank === 'yes';
    v.bank_accounts = (a.bankAccounts || []).map(function (p) {
      return { bank_institution: clean(p.institution), bank_type: clean(p.type), bank_last4: clean(p.last4), bank_ownership: clean(p.ownership) };
    }).filter(function (p) { return p.bank_institution; });
    v.asset_brokerage = a.assetBrokerage === 'yes';
    v.brokerage_accounts = (a.brokerageAccounts || []).map(function (p) {
      return { brokerage_institution: clean(p.institution), brokerage_type: clean(p.type), brokerage_last4: clean(p.last4), brokerage_ownership: clean(p.ownership) };
    }).filter(function (p) { return p.brokerage_institution; });
    v.asset_business = a.assetBusiness === 'yes';
    v.business_interests = (a.businessInterests || []).map(function (p) {
      return { business_name: clean(p.name), business_interest: clean(p.interest), business_ownership: clean(p.ownership) };
    }).filter(function (p) { return p.business_name; });
    v.asset_tangible = true;   /* household goods are always listed on Schedule A */
    v.has_witness = !!TRUST_WITNESS_STATES[v.state];
    v.state_note = st ? st.note : '';
    petVars(a, v);
    return v;
  }
  var RENDER_TRUST_JOINT = {
    pets: function () { return petsScreen(); },
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('First, where do you live?', 'This is the state whose law will govern your trust, and where you’ll sign it.' + (answers.state ? ' In ' + answers.state + ', you’ll sign it in front of a notary' + (TRUST_WITNESS_STATES[answers.state] ? ' and two witnesses.' : '.') : '')) +
        field('State', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        field('Is this a brand-new trust, or a restatement of one you already signed?', pills('trustType', [['NEW', 'A new trust'], ['RESTATEMENT', 'A restatement']], true)) +
        /* a restatement keeps the original trust's name: that is the only name asked for */
        (answers.trustType === 'RESTATEMENT' ?
          field('Name of your original trust', text('trustName', ''), 'Type it exactly as it appears on your trust, starting with \u201cThe\u201d (for example, \u201cThe Alvarez Family Trust\u201d) if your trust\u2019s name begins that way.') + field('Date your original trust was signed', '<input class="input" type="date" data-k="origTrustDate" value="' + val(answers.origTrustDate) + '">') :
          '') +
        '<div class="checks">' +
        (ABOUT_OK ? '' : '<label class="check"><input type="checkbox" data-k="ageOk"' + (answers.ageOk ? ' checked' : '') + '><span>We are both 18 or older.</span></label>' +
        '<label class="check"><input type="checkbox" data-k="freeOk"' + (answers.freeOk ? ' checked' : '') + '><span>We are creating this trust of our own free will.</span></label>') +
        '</div>';
    },
    about: function () {
      return stepHead('About you both', 'You’re both Trustmakers — the people creating the trust together.') +
        field('First Trustmaker’s full legal name', text('name1', 'For example, Maria Elena Alvarez', { auto: 'off' })) +
        field('Second Trustmaker’s full legal name', text('name2', 'For example, John Michael Alvarez')) +
        field('County where you live', countySelect('county'), 'Your other documents use this too, so you won’t be asked again.') +
        trustNameQ(true);
    },
    family: function () {
      var h = stepHead('Your family', '') +
        field('Marital status', pills('maritalStatus', [['MARRIED', 'Married'], ['PARTNER', 'Registered domestic partners']], true));
      var n1 = (clean(answers.name1).split(' ')[0]) || 'First Trustmaker', n2 = (clean(answers.name2).split(' ')[0]) || 'Second Trustmaker';
      var jrows = '<div class="rowset">' + answers.children.map(function (c, k) {
        return '<div class="rowitem"><input class="input" data-list="children" data-i="' + k + '" data-f="name" value="' + val(c.name) + '" placeholder="Child ' + (k + 1) + ' full name" aria-label="Child ' + (k + 1) + '">' +
          relSelect('children', k, c.rel, [['both', 'Both of ours'], ['p1', 'Only ' + n1 + '’s (prior relationship)'], ['p2', 'Only ' + n2 + '’s (prior relationship)']]) +
          rm('children', k, 'child ' + (k + 1), answers.children.length > 0) + '</div>';
      }).join('') + '</div>';
      h += field('Children', jrows + addBtn('children', '+ Add a child'), 'Leave blank if you have no children. For each child, choose whose child they are.');
      h += field('Anyone you want to intentionally exclude? (optional)', '<div class="rowset">' + answers.excluded.map(function (x, i) {
        return '<div class="rowitem two"><input class="input" data-list="excluded" data-i="' + i + '" data-f="name" value="' + val(x.name) + '" placeholder="Full name">' +
          '<input class="input" data-list="excluded" data-i="' + i + '" data-f="relationship" value="' + val(x.relationship) + '" placeholder="Relationship">' +
          rm('excluded', i, 'excluded person ' + (i + 1), answers.excluded.length > 1) + '</div>';
      }).join('') + '</div>' + addBtn('excluded', '+ Add another'));
      return h;
    },
    trustee: function () {
      /* Greg, 28 Nov 2026: the personal documents let each person pick an agent from a dropdown (often the spouse), so
         couples expected to name each other here too. The joint trust does that automatically -- said plainly first. */
      return stepHead('Who should manage your trust if neither of you can?', 'While you\u2019re both able, you serve together as Trustees.') +
        '<div class="jt-note"><strong>If one of you dies or can\u2019t serve, the other serves alone as Trustee.</strong> This is automatic, so you don\u2019t need to name each other here. The people you name below take over only when neither of you can serve.</div>' +
        trusteeFields();
    },
    firstdeath: function () {
      return stepHead('When the first of you dies, what happens to that person\u2019s share?', 'Either way, the survivor keeps full control of their own share, and everything is provided for the survivor first. The difference is what happens to the share of the one who died.') +
        cards('firstDeathPlan', [
          ['SURVIVOR', 'It all stays with the survivor', 'Both shares stay in one trust the survivor fully controls. The survivor can use it, manage it, and change the trust, including who receives what is left at the end.'],
          ['FAMILY', 'Set aside the first share in a Family Trust', 'The share of the one who died goes into a separate trust that can\u2019t be changed. It can pay for the survivor\u2019s health, education, maintenance, and support, and what is left goes to your final beneficiaries.']
        ]) +
        '<p class="hint">If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.</p>';
    },
    gifts: function () {
      var n1 = firstName(answers.name1) || 'the first of you', n2 = firstName(answers.name2) || 'the second of you';
      var WHEN = [['P1', 'When ' + n1 + ' dies'], ['P2', 'When ' + n2 + ' dies'], ['BOTH', 'After both of you have died']];
      answers.jointGifts = jointGiftList(answers);
      if (!answers.jointGifts.length) answers.jointGifts = [{ description: '', to: '', beneficiary: '', when: '', contingent: 'DESCENDANTS', contingentName: '' }];
      function giftRows() {
        return '<div class="rowset">' + answers.jointGifts.map(function (g, i) {
          return '<div class="rowitem stack"><input class="input" data-list="jointGifts" data-i="' + i + '" data-f="description" value="' + val(g.description) + '" placeholder="What (e.g., $5,000, or my piano)" aria-label="Gift ' + (i + 1) + '">' +
            giftToSelect('jointGifts', i, g.to) +
            '<input class="input" data-list="jointGifts" data-i="' + i + '" data-f="beneficiary" value="' + val(g.beneficiary) + '" placeholder="' + esc(giftToPh(g.to)) + '" aria-label="Gift ' + (i + 1) + ' recipient">' +
            '<select class="input" data-list="jointGifts" data-i="' + i + '" data-f="when" aria-label="When gift ' + (i + 1) + ' is made"><option value="">When?</option>' +
            WHEN.map(function (w) { return '<option value="' + w[0] + '"' + (g.when === w[0] ? ' selected' : '') + '>' + esc(w[1]) + '</option>'; }).join('') + '</select>' +
            rm('jointGifts', i, 'gift ' + (i + 1), answers.jointGifts.length > 1) + '</div>';
        }).join('') + '</div>' + addBtn('jointGifts', '+ Add another gift');
      }
      if (!answers.wantsGifts && answers.jointGifts.some(function (g) { return clean(g.description) || clean(g.beneficiary); })) answers.wantsGifts = 'yes';
      var top = stepHead('Do you want to leave any specific gifts?', (answers.firstDeathPlan === 'SURVIVOR' ? 'When the first of you dies, everything stays in the trust for the survivor. ' : 'When the first of you dies, the survivor\u2019s share stays in a Survivor\u2019s Trust the survivor controls, and the other share goes into a Family Trust for the survivor\u2019s support. ') + 'After both of you have died, what\u2019s left is divided among the people you name on the next screen. You don\u2019t need to name each other anywhere. Specific gifts are optional: they leave particular items or amounts to other people.') +
        pills('wantsGifts', [['yes', 'Yes, add a gift'], ['no', 'No, skip this']], true);
      if (answers.wantsGifts !== 'yes') return top;
      return top +
        field('Gifts', giftRows(), 'For each gift, choose when it is made. \u201cWhen ' + esc(n1) + ' dies\u201d means at ' + esc(n1) + '\u2019s death, whether ' + esc(n1) + ' dies first or second, from ' + esc(n1) + '\u2019s share. \u201cAfter both of you have died\u201d gifts are made before the rest is divided among your final beneficiaries.') +
        '<p class="hint"><strong>Firearms.</strong> Leaving firearms to someone is subject to federal and state law. Items regulated under the federal National Firearms Act (such as suppressors and short-barreled rifles) have special transfer rules, and some people hold them in a separate firearms trust. Rules on transferring other firearms differ from state to state. If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.</p>';
    },
    residuary: function () {
      return stepHead('Who gets everything else, after both of you have died?', 'The surviving spouse or partner is provided for first. These are your final beneficiaries: the people or organizations who receive what\u2019s left after both of you have died' + (answers.firstDeathPlan === 'SURVIVOR' ? ' (the survivor can change this list later).' : ' (the survivor can change who receives the survivor\u2019s own share, but not the Family Trust).') + ' Don\u2019t list each other here. For each beneficiary, choose who or what it is, then the share. If one of them dies before you, that share goes to their descendants, or if none, to the others on this list. A charity\u2019s share goes to the organization that carries on its work, or, if it no longer exists, to a charity with a similar purpose that your trustee chooses.') +
        residuaryRows();
    },
    assets: function () {
      function assetBlock(flagKey, label, listKey, cols, ph) {
        var h = field(label, pills(flagKey, [['yes', 'Yes'], ['no', 'No']], true));
        if (answers[flagKey] === 'yes') {
          h += '<div class="rowset">' + answers[listKey].map(function (row, i) {
            /* one labeled box per line, so each answer stays identifiable after the example text disappears */
            return '<div class="rowitem fields">' + cols.map(function (c) {
              return '<label class="af"><span>' + c.lab + '</span><input class="input" data-list="' + listKey + '" data-i="' + i + '" data-f="' + c.f + '" value="' + val(row[c.f]) + '" placeholder="' + c.ph + '"></label>';
            }).join('') + rm(listKey, i, label.toLowerCase() + ' ' + (i + 1), answers[listKey].length > 1) + '</div>';
          }).join('') + '</div>' + addBtn(listKey, '+ Add another');
        }
        return h;
      }
      return stepHead('What are you funding your trust with?', 'This becomes Schedule A, your trust’s property list. You can also transfer property to your trust later — listing it here doesn’t replace a deed or account-retitling.') +
        assetBlock('assetRealProperty', 'Real estate', 'realProperty', [{ f: 'address', lab: 'Property address', ph: '' }, { f: 'ownership', lab: 'Ownership', ph: 'e.g., joint tenants, or community property' }, { f: 'reference', lab: 'Description (optional)', ph: 'e.g., personal residence, or a parcel number' }]) +
        assetBlock('assetBank', 'Bank or credit union accounts', 'bankAccounts', [{ f: 'institution', lab: 'Bank or company', ph: '' }, { f: 'type', lab: 'Account type', ph: 'e.g., checking or savings' }, { f: 'last4', lab: 'Last 4 digits only', ph: 'never the full number' }, { f: 'ownership', lab: 'Ownership', ph: 'e.g., joint, or community property' }]) +
        assetBlock('assetBrokerage', 'Investment or brokerage accounts', 'brokerageAccounts', [{ f: 'institution', lab: 'Bank or company', ph: '' }, { f: 'type', lab: 'Account type', ph: 'e.g., individual brokerage' }, { f: 'last4', lab: 'Last 4 digits only', ph: 'never the full number' }, { f: 'ownership', lab: 'Ownership', ph: 'e.g., joint, or community property' }]) +
        assetBlock('assetBusiness', 'Business interests', 'businessInterests', [{ f: 'name', lab: 'Business name', ph: '' }, { f: 'interest', lab: 'Your interest', ph: 'e.g., 50% member' }, { f: 'ownership', lab: 'Ownership', ph: 'e.g., joint, or community property' }]) +
        '<p class="hint"><strong>Household goods and other tangible personal property</strong> (furniture, jewelry, art, and similar belongings) are always included in Schedule A as a group.</p>';
    },
    signing: function () {
      return stepHead('Signing', '') +
        signCountyField('') +
        signDateField('If you do know the date you\u2019ll sign in front of the notary, enter it and sign on that date. It becomes your trust\u2019s date, and your Certification of Trust, Assignment, Schedule A and pour-over will use it too. If you leave it blank, write the same date by hand on all of them when you sign.');
    },
    review: function () {
      var v = buildVarsTrustJoint(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      return stepHead('Your trust is ready to review', 'Read every word. Then download the PDF, print it, and follow your signing steps.') +
        '<div class="sum">' +
        row('Trust name', esc(v.trust_name), answers.trustType === 'RESTATEMENT' ? 'start' : 'about') +
        row('State', esc(v.state), 'start') +
        row('Trustmakers', esc(v.name1) + (v.name2 ? ' and ' + esc(v.name2) : ''), 'about') +
        row('Successor trustee', v.is_cotrustees ? 'Together' + (v.cotrustee_separate ? ' (each may act alone)' : '') + ': ' + v.cotrustees.map(function (c) { return esc(c.cotrustee); }).join(', ') + (v.has_backup_trustees ? '<br>Backup(s): ' + v.backup_trustees.map(function (b) { return esc(b.backup_trustee); }).join(', ') : '') : v.successors.map(function (s) { return esc(s.successor); }).join(', then '), 'trustee') +
        (v.has_any_gifts ? row('Specific gifts', [].concat(
          v.tm1_gifts.map(function (g) { return esc(g.gift_description) + ' to ' + esc(g.gift_beneficiary) + ' (when ' + esc(firstName(v.name1)) + ' dies)'; }),
          v.tm2_gifts.map(function (g) { return esc(g.gift_description) + ' to ' + esc(g.gift_beneficiary) + ' (when ' + esc(firstName(v.name2)) + ' dies)'; }),
          v.survivor_death_gifts.map(function (g) { return esc(g.gift_description) + ' to ' + esc(g.gift_beneficiary) + ' (after both have died)'; })).join('<br>'), 'gifts') : '') +
        row('Final beneficiaries', v.residuary.map(function (r) { return esc(r.residuary_name) + (r.residuary_pct ? ' (' + esc(r.residuary_pct) + '%)' : ''); }).join('<br>'), 'residuary') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your trust</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateTrustJoint(id) {
    var a = answers, e = [], st = states.map[a.state];
    if (id === 'start') {
      if (!st) e.push('Choose your state.');
      else if (!st.supported) e.push(st.note || 'We can’t offer a trust in that state yet.');
      /* no preset answer (Greg, 28 Nov 2026): with "A new trust" preset, a package skipped this whole screen
         (the state carries over), so a customer wanting a restatement never saw the choice */
      if (!a.trustType) e.push('Tell us whether this is a new trust or a restatement of one you already signed.');
      if (a.trustType === 'RESTATEMENT' && !clean(a.trustName)) e.push('Enter the name of your original trust.');
      if (a.trustType === 'RESTATEMENT') {
        if (!a.origTrustDate) e.push('Enter the date your original trust was signed.');
      }
      if (!a.ageOk) e.push('Confirm that you are both 18 or older.');
      if (!a.freeOk) e.push('Confirm that you are creating this trust of your own free will.');
    } else if (id === 'about') {
      if (clean(a.name1).length < 2) e.push('Enter the first Trustmaker’s full legal name.');
      if (clean(a.name2).length < 2) e.push('Enter the second Trustmaker’s full legal name.');
      trustNameErrors(a, e);
    } else if (id === 'family') {
      if ((a.children || []).some(function (c) { return clean(c.name) && !c.rel; })) e.push('For each child, choose whose child they are.');
      if (!a.maritalStatus) e.push('Choose whether you are married or registered domestic partners.');
    } else if (id === 'trustee') {
      if (!clean(((a.successors || [])[0] || {}).name)) e.push('Enter the name of your successor trustee.');
      anotherErrors(a, e, 'successor trustee', true, (a.successors || []).slice(1).some(function (x) { return clean(x.name); }), (a.cotrustees || []).filter(function (x) { return clean(x.name); }).length);
    } else if (id === 'firstdeath') {
      if (!a.firstDeathPlan) e.push('Choose what happens to the first share.');
    } else if (id === 'gifts') {
      if (!a.wantsGifts) e.push('Choose whether you want to leave any specific gifts.');
      else if (a.wantsGifts === 'yes') {
        var gs = jointGiftList(a).filter(function (g) { return clean(g.description) || clean(g.beneficiary); });
        if (!gs.length) e.push('Add at least one gift, or choose \u201cNo, skip this.\u201d');
        else if (gs.some(function (g) { return !clean(g.description) || !clean(g.beneficiary); })) e.push('Each gift needs both what it is and who receives it.');
        if (gs.length && giftTypeMissing(gs)) e.push(GIFT_TO_ERR);
        if (gs.some(function (g) { return !g.when; })) e.push('For each gift, choose when it is made.');
      }
    } else if (id === 'pets') {
      petsErrors(a, e);
    } else if (id === 'residuary') {
      if (!(a.residuary || []).some(function (r) { return clean(r.name); })) e.push('Add at least one beneficiary for the rest of your trust.');
      residuaryChecks(a, e);
    } else if (id === 'signing') {
      if (!clean(a.signingCounty)) e.push('Enter the county where you’ll sign.');
    }
    return e;
  }

  /* ---------- CERTIFICATION OF TRUST ---------- */
  var EMPTY_CERT = {
    state: '',
    trustName: '', origTrustDate: '', trustRestated: '', restatementDate: '',
    hasAmendments: '', amendments: [{ title: '', date: '' }],
    trustmakers: [{ name: '' }],
    trustees: [{ name: '', address: '' }],
    trusteeRule: '', minSignatures: '',
    revocability: 'REVOCABLE', revocablePortion: '', irrevocablePortion: '',
    hasLimitations: '', limitationsSummary: '',
    titleFormat: '',
    signingCounty: '', signingDate: ''
  };
  var ROWS_CERT = {
    amendments: { title: '', date: '' },
    trustmakers: { name: '' },
    trustees: { name: '', address: '' }
  };
  var STEPS_CERT = [
    { id: 'start', label: 'Your trust' },
    { id: 'trustmakers', label: 'Trustmakers' },
    { id: 'trustees', label: 'Current trustees' },
    { id: 'authority', label: 'Trustee authority', show: function (a) { return (a.trustees || []).filter(function (t) { return clean(t.name); }).length > 1; } },
    { id: 'revocability', label: 'Revocability' },
    { id: 'powers', label: 'Limitations', show: function (a) { return !madeHere(a); } },
    { id: 'title', label: 'How to title property' },
    { id: 'signing', label: 'Signing' },
    { id: 'review', label: 'Review and sign' }
  ];
  function buildVarsCert(a, states, settings) {
    var v = {}, st = states.map[a.state] || null;
    v.state = st ? st.name : '';
    /* the document text adds its own "County"/"Parish" word around this -- strip a trailing one
       off if someone typed it themselves (e.g. "Orleans Parish"), so it doesn't double up */
    v.county = clean(a.signingCounty).replace(/\s+(county|parish)$/i, '');
    v.signing_date = a.signingDate ? longDate(a.signingDate) : '';
    v.signing_state = v.state ? trustSlug(v.state) : '';
    v.trust_name = capThe(clean(a.trustName));
    v.orig_trust_date = a.origTrustDate ? longDate(a.origTrustDate) : '';
    v.trust_restated = a.trustRestated === 'yes';
    v.restatement_date = a.restatementDate ? longDate(a.restatementDate) : '';
    v.amendments = (a.amendments || []).map(function (x) { return { amendment_title: clean(x.title), amendment_date: x.date ? longDate(x.date) : '' }; }).filter(function (x) { return x.amendment_title; });
    v.has_amendments = a.hasAmendments === 'yes' && v.amendments.length > 0;
    v.trustmakers = (a.trustmakers || []).map(function (x) { return { trustmaker_name: clean(x.name) }; }).filter(function (x) { return x.trustmaker_name; });
    /* "Trustmaker / Settlor: Jane Sample" or "Trustmakers / Settlors: Jane Sample and John Sample", as in the Affidavit of Trustee */
    var tmn = v.trustmakers.map(function (t) { return t.trustmaker_name; });
    v.one_trustmaker = tmn.length < 2;
    v.trustmaker_names = tmn.length < 3 ? tmn.join(' and ') : tmn.slice(0, -1).join(', ') + ', and ' + tmn[tmn.length - 1];
    v.trustees = (a.trustees || []).map(function (x) { return { trustee_name: clean(x.name), trustee_address: clean(x.address) }; }).filter(function (x) { return x.trustee_name; });
    v.single_trustee = v.trustees.length <= 1;
    v.trustee_rule = a.trusteeRule || 'ANY_ONE';
    v.min_signatures = clean(a.minSignatures);
    var ownC = ownTrustRule(a); if (ownC) { v.trustee_rule = ownC.rule; v.min_signatures = ownC.min; }
    v.own_trust_rule = !!ownC;
    v.own_joint_spouses = ownJointSpouses(a);
    v.trustee_count = String(v.trustees.length);
    v.revocability = a.revocability === 'IRREVOCABLE' ? 'IRREVOCABLE' : (a.revocability === 'PARTIAL' ? 'PARTIAL' : 'REVOCABLE');
    /* the power to revoke is held by the Trustmaker(s) themselves, same as Tovakin's own trust builders --
       no separate question needed */
    v.revocation_holders = v.trustmakers.map(function (t) { return { holder_name: t.trustmaker_name }; });
    v.revocable_portion = clean(a.revocablePortion);
    v.irrevocable_portion = clean(a.irrevocablePortion);
    v.has_limitations = a.hasLimitations === 'yes' && !!clean(a.limitationsSummary);
    v.limitations_summary = clean(a.limitationsSummary);
    /* no literal "the" before the trust name -- a trust name commonly starts with "The" itself
       (e.g. "The Alvarez Family Trust"), which would otherwise double up */
    v.title_format = trustTitle(v.trustees.map(function (t) { return t.trustee_name; }), v.trust_name, v.orig_trust_date, v.trust_restated ? v.restatement_date : '');
    v.certification_date = v.signing_date;
    v.certifying_trustee = v.trustees[0] ? v.trustees[0].trustee_name : '';
    v.state_note = st ? st.note : '';
    certStateRules(a, v, !!ownC);
    return v;
  }
  /* STATE RULES FOR THE CERTIFICATION (19 Oct 2026). Every state now prints one signature block per acting trustee. On top of that:
     taxpayer ID required in the document (a blank line the trustee fills in by hand -- the site never collects
     a Social Security number); sworn or penalty-of-perjury wording; and a few states' extra statements. */
  var CERT_TIN_STATES = { ALABAMA: 1, ALASKA: 1, CONNECTICUT: 1, DELAWARE: 1, DISTRICT_COLUMBIA: 1, ILLINOIS: 1, MASSACHUSETTS: 1,
    MARYLAND: 1, MISSOURI: 1, NEW_HAMPSHIRE: 1, NEW_MEXICO: 1, NORTH_CAROLINA: 1, OKLAHOMA: 1, OREGON: 1, PENNSYLVANIA: 1, VIRGINIA: 1, WEST_VIRGINIA: 1 };
  var CERT_SWORN = { IDAHO: 1, NEBRASKA: 1, NEVADA: 1, MICHIGAN: 1, VERMONT: 1, MINNESOTA: 1 };
  var CERT_PERJURY = { CALIFORNIA: 1, IOWA: 1 };
  function certStateRules(a, v, own) {
    var S = v.signing_state, f = own ? readTrustFacts() : null, p = f && f.people;
    v.tin_required = !!CERT_TIN_STATES[S];
    v.tin_label = S === 'OREGON' ? 'Last four digits of the Settlor\u2019s Social Security number, or the Trust\u2019s employer identification number' : 'Taxpayer Identification Number';
    v.tin_note = S === 'MARYLAND' ? 'If the Trust\u2019s taxpayer identification number is the Social Security number of a Settlor, it is omitted as permitted by Md. Code, Est. & Trusts \u00a7 14.5-910(a)(7).'
      : S === 'NORTH_CAROLINA' ? 'In a real property transaction, if this number is a Settlor\u2019s Social Security number, it may be withheld as permitted by N.C. Gen. Stat. \u00a7 36C-10-1013(j).'
      : S === 'ALASKA' ? 'Required if the Trust has a taxpayer identification number.' : '';
    v.cert_sworn = !!CERT_SWORN[S]; v.cert_perjury = !!CERT_PERJURY[S]; v.cert_pains = S === 'MASSACHUSETTS';
    v.cert_amend = S === 'ILLINOIS' || S === 'OREGON';
    v.cert_successors = S === 'TENNESSEE' || S === 'MISSISSIPPI';
    v.successor_names = p ? [p.first].concat(p.others || [], p.backups || []).filter(Boolean).join(', ') : '______________________________';
    v.cert_original = S === 'VERMONT' || S === 'SOUTH_DAKOTA' || S === 'MINNESOTA';
    v.original_trustees = own && v.trustmaker_names ? v.trustmaker_names : '______________________________';
    v.cert_court = S === 'VERMONT' || S === 'SOUTH_DAKOTA';
    v.cert_vt_nolimits = S === 'VERMONT';
    v.cert_sd_prior = S === 'SOUTH_DAKOTA';
    v.cert_mn = S === 'MINNESOTA';
    v.cert_fl_direction = S === 'FLORIDA';
    v.cert_title_note = (S === 'LOUISIANA' || S === 'RHODE_ISLAND') ? 'For a transaction involving real estate, a title company may require the separate form that ' + v.state + ' law provides for that purpose.' : '';
  }
  var RENDER_CERT = {
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('First, tell us about your trust', 'This is the state whose law governs your trust, and where you’ll sign this Certification in front of a notary.') +
        field('State', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        field('Name of your trust', text('trustName', 'For example, The Alvarez Family Trust'), 'Type it exactly as it appears on your trust, starting with \u201cThe\u201d (for example, \u201cThe Alvarez Family Trust\u201d) if your trust\u2019s name begins that way.') +
        (handOrig(answers) ? HAND_DATE_NOTE : field('Date your trust was originally signed', '<input class="input" type="date" data-k="origTrustDate" value="' + val(answers.origTrustDate) + '">')) +
        field('Has your trust been restated since then?', pills('trustRestated', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.trustRestated === 'yes' && handRest(answers) ? HAND_DATE_NOTE : '') + (answers.trustRestated === 'yes' && !handRest(answers) ? field('Date of the most recent restatement', '<input class="input" type="date" data-k="restatementDate" value="' + val(answers.restatementDate) + '">') : '') +
        field('Has your trust been amended, without a full restatement?', pills('hasAmendments', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasAmendments === 'yes' ? field('Amendments', '<div class="rowset">' + answers.amendments.map(function (a, i) {
          return '<div class="rowitem two"><input class="input" data-list="amendments" data-i="' + i + '" data-f="title" value="' + val(a.title) + '" placeholder="Title (e.g., First Amendment)">' +
            '<input class="input" data-list="amendments" data-i="' + i + '" data-f="date" type="date" value="' + val(a.date) + '">' +
            rm('amendments', i, 'amendment ' + (i + 1), answers.amendments.length > 1) + '</div>';
        }).join('') + '</div>' + addBtn('amendments', '+ Add another')) : '');
    },
    trustmakers: function () {
      return stepHead('Trustmakers', 'The person or people who created the trust.') +
        field('Trustmaker(s)', nameRows('trustmakers', 'Trustmaker', 0) + addBtn('trustmakers', '+ Add another'));
    },
    trustees: function () {
      return stepHead('Current trustees', 'Everyone currently serving as Trustee right now — not a successor trustee who hasn’t stepped in yet.') +
        field('Trustees', '<div class="rowset">' + answers.trustees.map(function (t, i) {
          return '<div class="rowitem two"><input class="input" data-list="trustees" data-i="' + i + '" data-f="name" value="' + val(t.name) + '" placeholder="Full legal name">' +
            '<input class="input" data-list="trustees" data-i="' + i + '" data-f="address" value="' + val(t.address) + '" placeholder="Address (street, city, state, ZIP)">' +
            rm('trustees', i, 'trustee ' + (i + 1), answers.trustees.length > 1) + '</div>';
        }).join('') + '</div>' + addBtn('trustees', '+ Add another trustee'));
    },
    authority: function () {
      if (answers.trustees.filter(function (t) { return clean(t.name); }).length <= 1) {
        return stepHead('Trustee authority', '') + '<p class="hint">With a single Trustee, that Trustee may act alone. There’s nothing else to answer here.</p>';
      }
      var own = ownTrustRule(answers);
      if (own) { answers.trusteeRule = own.rule; answers.minSignatures = own.min; return stepHead('Trustee authority', '') + ownTrustRuleNote(own); }
      var h = stepHead('Trustee authority', 'With more than one Trustee currently serving, how do they act together?') +
        field('Action and signature rule', pills('trusteeRule', [['ANY_ONE', 'Any one may act alone'], ['ALL', 'All must act jointly'], ['MAJORITY', 'A majority may act']], true));
      if (answers.trusteeRule === 'MAJORITY') h += field('Minimum number of Trustees required to act', text('minSignatures', 'For example, 2'));
      return h;
    },
    revocability: function () {
      var h = stepHead('Revocability', '') +
        field('Is your trust revocable or irrevocable?', pills('revocability', [['REVOCABLE', 'Revocable'], ['IRREVOCABLE', 'Irrevocable'], ['PARTIAL', 'Partly both']], true), 'Most living trusts are fully revocable while the Trustmaker is alive and able.');
      if (answers.revocability === 'PARTIAL') {
        h += field('Describe the revocable portion', text('revocablePortion', ''));
        h += field('Describe the irrevocable portion', text('irrevocablePortion', ''));
      }
      return h;
    },
    powers: function () {
      return stepHead('Limits on the Trustee', 'This only matters if your trust itself says the Trustee needs someone’s permission, or must follow a special rule, before doing certain things, for example “the Trustee may not sell the family home without my daughter’s written consent.” Check the Trustee’s powers section of your trust if you’re not sure.') +
        field('Does your trust limit what the Trustee can do, or require someone’s consent first?', pills('hasLimitations', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasLimitations === 'yes' ? field('Describe the limitation, direction, or required consent', text('limitationsSummary', '')) : '');
    },
    title: function () {
      var tv = buildVarsCert(answers, states, tpl.settings);
      return stepHead('How to title property in your trust', 'When you move property into your trust (a new deed for your home, or retitling a bank or brokerage account), give the bank or title company this exact wording. Your Certification states it too.') +
        '<div class="title-box">' + esc(tv.title_format) + '</div>' +
        '<p class="hint">It comes from your trustees’ names, your trust’s name and its date. To change it, go back and edit those answers.</p>';
    },
    signing: function () {
      return stepHead('Signing', '') +
        signCountyField('') +
        signDateField();
    },
    review: function () {
      var v = buildVarsCert(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      return stepHead('Your Certification is ready to review', 'Read every word. Then download the PDF, print it, and follow your signing steps.') +
        '<div class="sum">' +
        row('Trust name', esc(v.trust_name), 'start') +
        row('State', esc(v.state), 'start') +
        row('Trustmaker(s)', v.trustmakers.map(function (t) { return esc(t.trustmaker_name); }).join(', '), 'trustmakers') +
        row('Current trustee(s)', v.trustees.map(function (t) { return esc(t.trustee_name); }).join(', '), 'trustees') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateCert(id) {
    var a = answers, e = [], st = states.map[a.state];
    if (id === 'start') {
      if (!st) e.push('Choose your state.');
      else if (!st.supported) e.push(st.note || 'We can’t offer a Certification of Trust in that state yet.');
      if (!clean(a.trustName)) e.push('Name your trust.');
      if (!a.origTrustDate && !handOrig(a)) e.push('Enter the date your trust was originally signed.');
      if (!a.trustRestated) e.push('Answer whether your trust has been restated.');
      if (a.trustRestated === 'yes' && !a.restatementDate && !handRest(a)) e.push('Enter the date of the most recent restatement.');
      if (!a.hasAmendments) e.push('Answer whether your trust has been amended.');
    } else if (id === 'trustmakers') {
      if (!(a.trustmakers || []).some(function (t) { return clean(t.name); })) e.push('Name at least one Trustmaker.');
    } else if (id === 'trustees') {
      if (!(a.trustees || []).some(function (t) { return clean(t.name); })) e.push('Name at least one currently acting Trustee.');
    } else if (id === 'authority') {
      var count = (a.trustees || []).filter(function (t) { return clean(t.name); }).length;
      if (count > 1 && !a.trusteeRule) e.push('Choose how your Trustees act together.');
      if (count > 1 && a.trusteeRule === 'MAJORITY' && !clean(a.minSignatures)) e.push('Enter the minimum number of Trustees required to act.');
    } else if (id === 'revocability') {
      if (!a.revocability) e.push('Choose whether your trust is revocable or irrevocable.');
    } else if (id === 'powers') {
      if (answers.hasLimitations === 'yes' && !clean(a.limitationsSummary)) e.push('Describe the limitation, or answer No.');
    } else if (id === 'signing') {
      if (!clean(a.signingCounty)) e.push('Enter the county where you’ll sign.');
    }
    return e;
  }

  /* ---------- AFFIDAVIT OF TRUSTEE ---------- */
  var EMPTY_AFFIDAVIT = {
    state: '',
    trustType: 'SINGLE',
    trustName: '', origTrustDate: '', trustRestated: '', restatementDate: '',
    tm1Name: '', tm2Name: '',
    trustmakerStatus: 'LIVING',
    jointPhase: 'BOTH_LIVING', adminShare: '', adminShareType: 'SURVIVORS_TRUST',
    affiantName: '', affiantWho: '', affiantIsSuccessor: '',
    trustees: [{ name: '' }],
    trusteeRule: '',
    hasTransaction: '', transactionAuthority: '', hasRestriction: '', transactionRestriction: '',
    signingCity: '', signingCounty: '', signingDate: ''
  };
  var ROWS_AFFIDAVIT = {
    trustees: { name: '' }
  };
  var STEPS_AFFIDAVIT = [
    { id: 'start', label: 'Your trust' },
    { id: 'trustmakers', label: 'Trustmakers' },
    { id: 'affiant', label: 'About you' },
    { id: 'trustees', label: 'Current trustees' },
    { id: 'authority', label: 'Trustee authority', show: function (a) { return (a.trustees || []).filter(function (t) { return clean(t.name); }).length > 1; } },
    { id: 'signing', label: 'Signing' },
    { id: 'review', label: 'Review and sign' }
  ];
  function buildVarsAffidavit(a, states, settings) {
    var v = {}, st = states.map[a.state] || null;
    v.state = st ? st.name : '';
    /* the jurat text appends its own "County"/"Parish" word after this -- strip one off if
       someone typed it themselves (e.g. "Orleans Parish"), so it doesn't double up */
    v.county = clean(a.signingCounty).replace(/\s+(county|parish)$/i, '');
    v.signing_city = clean(a.signingCity);
    v.signing_date = a.signingDate ? longDate(a.signingDate) : '';
    v.signing_state = v.state ? trustSlug(v.state) : '';
    v.trust_type = a.trustType === 'JOINT' ? 'JOINT' : 'SINGLE';
    v.trust_name = capThe(clean(a.trustName));
    v.orig_trust_date = a.origTrustDate ? longDate(a.origTrustDate) : '';
    v.trust_restated = a.trustRestated === 'yes';
    v.restatement_date = a.restatementDate ? longDate(a.restatementDate) : '';
    v.tm1_name = clean(a.tm1Name);
    v.tm2_name = clean(a.tm2Name);
    v.trustmaker_status = a.trustmakerStatus === 'DECEASED' ? 'DECEASED' : 'LIVING';
    v.joint_phase = a.jointPhase === 'FIRST_DECEASED' ? 'FIRST_DECEASED' : (a.jointPhase === 'BOTH_DECEASED' ? 'BOTH_DECEASED' : 'BOTH_LIVING');
    if (a.adminShareType === 'FAMILY_TRUST' && noFamilyTrust(a)) a.adminShareType = 'SURVIVORS_TRUST';
    v.admin_share = clean(a.adminShare) || (a.adminShareType === 'FAMILY_TRUST' ? 'Family Trust' : (a.adminShareType === 'SURVIVORS_TRUST' ? "Survivor's Trust" : ''));
    v.admin_share_type = a.adminShareType || 'SURVIVORS_TRUST';
    v.affiant_is_successor = a.affiantIsSuccessor === 'yes';
    v.affiant_name = affiantList(a)[0] || '';
    v.affiants = affiantList(a);
    v.affiant_capacity = v.affiant_is_successor ? 'Successor Trustee' : 'Trustee';
    v.trustees = (a.trustees || []).map(function (t) { return { trustee_name: clean(t.name) }; }).filter(function (t) { return t.trustee_name; });
    v.single_trustee = v.trustees.length <= 1;
    v.trustee_name = v.trustees[0] ? v.trustees[0].trustee_name : '';
    v.trustee_rule = a.trusteeRule || 'ANY_ONE';
    var ownA = ownTrustRule(a); if (ownA) v.trustee_rule = ownA.rule;
    v.own_trust_rule = !!ownA;
    v.own_joint_spouses = ownJointSpouses(a);
    /* the pending-transaction and restriction questions were removed (27 Oct 2026, Greg): the Affidavit states
       general status and authority only */
    v.has_transaction = false;
    v.transaction_authority = clean(a.transactionAuthority);
    v.has_restriction = false;
    v.transaction_restriction = clean(a.transactionRestriction);
    v.state_note = st ? st.note : '';
    /* real-estate notes: states whose own recordable instrument a title
       company or recorder will expect instead of this general affidavit */
    v.aff_state_note = ({
      CALIFORNIA: 'In California, to record a trustee’s death against real property, use the Affidavit – Death of Trustee under Probate Code sections 210 to 212, with a certified copy of the death certificate and the legal description attached. This Affidavit is not that document. A Preliminary Change of Ownership Report may also be required.',
      COLORADO: 'For Colorado real property, a Statement of Authority under C.R.S. § 38-30-172 may be required.',
      OHIO: 'For Ohio real property, a title company may require an affidavit of facts relating to title under R.C. 5301.252 or a memorandum of trust under R.C. 5301.255.',
      MICHIGAN: 'If this Affidavit will be recorded with a register of deeds, it must also comply with MCL 565.451a, including a legal description. For conveyances, a certificate of trust existence and authority or a certification of trust under MCL 700.7913 may be required.',
      MASSACHUSETTS: 'For Massachusetts real estate, registries and title insurers generally expect a trustee’s certificate under G.L. c. 184, § 35, or a certification of trust under G.L. c. 203E, § 1013.',
      LOUISIANA: 'For immovable property in Louisiana, the parish conveyance records generally require an extract of trust under La. R.S. 9:2092.'
    })[v.signing_state] || '';
    return v;
  }
  var RENDER_AFFIDAVIT = {
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('First, tell us about your trust', 'This is the state whose law governs your trust, and where you’ll sign this Affidavit in front of a notary.') +
        field('State', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        field('Is this a single-trustmaker trust or a joint trust?', pills('trustType', [['SINGLE', 'Single trustmaker'], ['JOINT', 'Joint (married couple or partners)']], true)) +
        field('Name of the trust', text('trustName', 'For example, The Alvarez Family Trust'), 'Type it exactly as it appears on the trust, starting with \u201cThe\u201d (for example, \u201cThe Alvarez Family Trust\u201d) if the trust\u2019s name begins that way.') +
        (handOrig(answers) ? HAND_DATE_NOTE : field('Date the trust was originally signed', '<input class="input" type="date" data-k="origTrustDate" value="' + val(answers.origTrustDate) + '">')) +
        field('Has the trust been restated since then?', pills('trustRestated', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.trustRestated === 'yes' && handRest(answers) ? HAND_DATE_NOTE : '') + (answers.trustRestated === 'yes' && !handRest(answers) ? field('Date of the most recent restatement', '<input class="input" type="date" data-k="restatementDate" value="' + val(answers.restatementDate) + '">') : '');
    },
    trustmakers: function () {
      var h = stepHead('Trustmakers', '');
      if (answers.trustType === 'JOINT') {
        h += field('First Trustmaker’s full legal name', text('tm1Name', ''));
        h += field('Second Trustmaker’s full legal name', text('tm2Name', ''));
        h += field('What is the trust’s current administrative phase?', pills('jointPhase', [['BOTH_LIVING', 'Both Trustmakers living'], ['FIRST_DECEASED', 'One deceased, one living'], ['BOTH_DECEASED', 'Both deceased']], true));
        if (answers.jointPhase === 'FIRST_DECEASED') {
          var noFT = noFamilyTrust(answers);
          if (noFT && answers.adminShareType === 'FAMILY_TRUST') answers.adminShareType = 'SURVIVORS_TRUST';
          h += field('Which trust or share does this Affidavit concern?', pills('adminShareType', [['SURVIVORS_TRUST', "Survivor's Trust"]].concat(noFT ? [] : [['FAMILY_TRUST', 'Family Trust']], [['OTHER', 'Something else']]), true));
          if (answers.adminShareType === 'OTHER') h += field('Describe the trust or share', text('adminShare', ''));
        }
      } else {
        h += field('Trustmaker’s full legal name', text('tm1Name', ''));
        h += field('Is the Trustmaker living or deceased?', pills('trustmakerStatus', [['LIVING', 'Living'], ['DECEASED', 'Deceased']], true));
      }
      return h;
    },
    affiant: function () {
      var a = answers, joint = a.trustType === 'JOINT' && clean(a.tm1Name) && clean(a.tm2Name);
      if (joint && !a.affiantWho && clean(a.affiantName)) a.affiantWho = sameName(a.affiantName, a.tm1Name) ? 'P1' : (sameName(a.affiantName, a.tm2Name) ? 'P2' : 'OTHER');
      if (a.affiantWho === 'BOTH' && !affiantBothOk(a)) a.affiantWho = '';
      var both = a.affiantWho === 'BOTH';
      var who = joint ? field('Who is signing this affidavit?', pills('affiantWho', [['P1', clean(a.tm1Name)], ['P2', clean(a.tm2Name)]]
        .concat(affiantBothOk(a) ? [['BOTH', 'Both of us (one affidavit each)']] : []).concat([['OTHER', 'Someone else']]), true),
        both ? 'Your document will hold two complete affidavits, one for each of you, each with its own notary section. Each of you swears to your own.' : '') : '';
      return stepHead('About you', 'The Affiant is the Trustee swearing to the facts in this Affidavit.') + who +
        (!joint || a.affiantWho === 'OTHER' ? field('Full legal name of the person signing', text('affiantName', '', { auto: 'off' })) : '') +
        field(both ? 'Are you signing as successor trustees (did you step in after the original Trustees)?' : 'Is the person signing a successor trustee (did they step in after the original Trustee)?', pills('affiantIsSuccessor', [['yes', 'Yes'], ['no', 'No']], true));
    },
    trustees: function () {
      return stepHead('Current trustees', 'Everyone currently serving as Trustee right now — not a successor trustee who hasn’t stepped in yet.') +
        field('Trustees', nameRows('trustees', 'Trustee', 0) + addBtn('trustees', '+ Add another'));
    },
    authority: function () {
      var count = answers.trustees.filter(function (t) { return clean(t.name); }).length;
      if (count <= 1) {
        return stepHead('Trustee authority', '') + '<p class="hint">With a single Trustee, that Trustee may act alone. There’s nothing else to answer here.</p>';
      }
      var own = ownTrustRule(answers);
      if (own) { answers.trusteeRule = own.rule; return stepHead('Trustee authority', '') + ownTrustRuleNote(own); }
      return stepHead('Trustee authority', 'With more than one Trustee currently serving, how do they act together?') +
        field('Action and decision rule', pills('trusteeRule', [['ANY_ONE', 'Any one may act alone'], ['ALL', 'All must act jointly'], ['MAJORITY', 'A majority may act']], true));
    },
    transaction: function () {
      return stepHead('Is this for a specific transaction?', 'Optional. Leave this as No if you just want to confirm your general status and authority as Trustee.') +
        field('Is there a specific pending transaction?', pills('hasTransaction', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasTransaction === 'yes' ? field('What is the Trustee authorized to do for this transaction?', text('transactionAuthority', 'For example, sell the property at 123 Main St')) : '') +
        (answers.hasTransaction === 'yes' ? field('Any restriction or limitation on this transaction? (optional)', pills('hasRestriction', [['yes', 'Yes'], ['no', 'No']], true)) : '') +
        (answers.hasTransaction === 'yes' && answers.hasRestriction === 'yes' ? field('Describe the restriction', text('transactionRestriction', '')) : '');
    },
    signing: function () {
      return stepHead('Signing', '') +
        field('City where you’ll sign', text('signingCity', '')) +
        signCountyField('') +
        signDateField();
    },
    review: function () {
      var v = buildVarsAffidavit(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      return stepHead('Your Affidavit is ready to review', 'Read every word. Then download the PDF, print it, and follow your signing steps — it must be sworn before a notary, not just signed.') +
        '<div class="sum">' +
        row('Trust name', esc(v.trust_name), 'start') +
        row('State', esc(v.state), 'start') +
        row(v.affiants.length > 1 ? 'Affiants (one affidavit each)' : 'Affiant', esc(v.affiants.join(' and ')), 'affiant') +
        row('Current trustee(s)', v.trustees.map(function (t) { return esc(t.trustee_name); }).join(', '), 'trustees') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateAffidavit(id) {
    var a = answers, e = [], st = states.map[a.state];
    if (id === 'start') {
      if (!st) e.push('Choose your state.');
      else if (!st.supported) e.push(st.note || 'We can’t offer an Affidavit of Trustee in that state yet.');
      if (!clean(a.trustName)) e.push('Name the trust.');
      if (!a.origTrustDate && !handOrig(a)) e.push('Enter the date the trust was originally signed.');
      if (!a.trustRestated) e.push('Answer whether the trust has been restated.');
      if (a.trustRestated === 'yes' && !a.restatementDate && !handRest(a)) e.push('Enter the date of the most recent restatement.');
    } else if (id === 'trustmakers') {
      if (!clean(a.tm1Name)) e.push(a.trustType === 'JOINT' ? 'Enter the first Trustmaker’s full legal name.' : 'Enter the Trustmaker’s full legal name.');
      if (a.trustType === 'JOINT' && !clean(a.tm2Name)) e.push('Enter the second Trustmaker’s full legal name.');
    } else if (id === 'affiant') {
      var jointA = a.trustType === 'JOINT' && clean(a.tm1Name) && clean(a.tm2Name);
      if (jointA && !a.affiantWho) e.push('Choose who is signing this affidavit.');
      else if ((!jointA || a.affiantWho === 'OTHER') && clean(a.affiantName).length < 2) e.push('Enter the full legal name of the person signing.');
      if (!a.affiantIsSuccessor) e.push('Answer whether you are a successor trustee.');
    } else if (id === 'trustees') {
      if (!(a.trustees || []).some(function (t) { return clean(t.name); })) e.push('Name at least one currently acting Trustee.');
      else affiantList(a).forEach(function (n) {
        if (!(a.trustees || []).some(function (t) { return sameName(t.name, n); })) e.push(n + ' is signing this affidavit, so list ' + n + ' as a current trustee.');
      });
    } else if (id === 'authority') {
      var count = (a.trustees || []).filter(function (t) { return clean(t.name); }).length;
      if (count > 1 && !a.trusteeRule) e.push('Choose how your Trustees act together.');
    } else if (id === 'transaction') {
      if (answers.hasTransaction === 'yes' && !clean(a.transactionAuthority)) e.push('Describe what the Trustee is authorized to do, or answer No.');
    } else if (id === 'signing') {
      if (!clean(a.signingCity)) e.push('Enter the city where you’ll sign.');
      if (!clean(a.signingCounty)) e.push('Enter the county where you’ll sign.');
    }
    return e;
  }

  /* ---------- GENERAL ASSIGNMENT OF PERSONAL PROPERTY TO TRUST ---------- */
  var EMPTY_ASSIGNMENT = {
    state: '',
    trustType: 'SINGLE',
    trustName: '', origTrustDate: '', trustRestated: '', restatementDate: '',
    tm1Name: '', tm2Name: '',
    revocability: 'FULLY_REVOCABLE',
    hasProperty: '', property: [{ description: '' }],
    wantsNotary: '', spouseMarried: '', spouseName: '',
    signingCounty: '', signingDate: ''
  };
  /* CONSENT OF SPOUSE (19 Oct 2026, Greg): in these community property states, a married
     Trustmaker's spouse signs a consent that changes nothing about the property's character */
  var ASSIGN_CP_STATES = { 'California': 1, 'Arizona': 1, 'Idaho': 1, 'Nevada': 1, 'New Mexico': 1, 'Texas': 1, 'Washington': 1, 'Wisconsin': 1, 'Louisiana': 1 };
  function assignAsksSpouse(a) { return a.trustType !== 'JOINT' && !!ASSIGN_CP_STATES[a.state]; }
  var ROWS_ASSIGNMENT = {
    property: { description: '' }
  };
  var STEPS_ASSIGNMENT = [
    { id: 'start', label: 'Your trust' },
    { id: 'trustmakers', label: 'Trustmakers' },
    { id: 'revocability', label: 'Revocability' },
    { id: 'property', label: 'Specific property' },
    { id: 'notary', label: 'Notarization' },
    { id: 'signing', label: 'Signing' },
    { id: 'review', label: 'Review and sign' }
  ];
  function buildVarsAssignment(a, states, settings) {
    var v = {}, st = states.map[a.state] || null;
    v.state = st ? st.name : '';
    /* the execution line adds its own "County" word after this -- strip a trailing one
       off if someone typed it themselves (e.g. "Orleans Parish"), so it doesn't double up */
    v.county = clean(a.signingCounty).replace(/\s+(county|parish)$/i, '');
    v.county_label = v.state === 'Louisiana' ? 'Parish' : 'County';
    /* where it's signed: Alaska has no counties and the District of Columbia none either */
    v.exec_place = v.state === 'District of Columbia' ? 'the District of Columbia' : v.state === 'Alaska' ? (v.county ? v.county + ', ' : '') + 'Alaska' : [v.county ? v.county + ' ' + v.county_label : '', v.state].filter(Boolean).join(', ');
    v.signing_date = a.signingDate ? longDate(a.signingDate) : '';
    v.trust_type = a.trustType === 'JOINT' ? 'JOINT' : 'SINGLE';
    v.trust_name = capThe(clean(a.trustName));
    v.orig_trust_date = a.origTrustDate ? longDate(a.origTrustDate) : '';
    v.trust_restated = a.trustRestated === 'yes';
    v.restatement_date = a.restatementDate ? longDate(a.restatementDate) : '';
    v.tm1_name = clean(a.tm1Name);
    v.tm2_name = clean(a.tm2Name);
    v.trustee_caption = (v.trust_type === 'JOINT' && v.tm2_name) ? (v.tm1_name + ' and ' + v.tm2_name) : v.tm1_name;
    v.revocability = a.revocability || 'FULLY_REVOCABLE';
    v.property = (a.property || []).map(function (p) { return { property_description: clean(p.description) }; }).filter(function (p) { return p.property_description; });
    v.has_property = v.property.length > 0;
    /* Louisiana requires an authentic act (La. R.S. 9:1931-1932; C.C. arts. 1541, 1544), so its notary page always prints */
    v.wants_notary = a.wantsNotary === 'yes' || v.state === 'Louisiana';
    v.spouse_consent = assignAsksSpouse(a) && a.spouseMarried === 'yes' && !!clean(a.spouseName);
    v.spouse_name = clean(a.spouseName);
    v.signing_state = v.state ? trustSlug(v.state) : '';
    v.state_note = st ? st.note : '';
    return v;
  }
  var RENDER_ASSIGNMENT = {
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('First, tell us about your trust', 'No state requires anything special to sign this document, so this is just for the header and the execution line.') +
        field('State', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        field('Is this a single-trustmaker trust or a joint trust?', pills('trustType', [['SINGLE', 'Single trustmaker'], ['JOINT', 'Joint (married couple or partners)']], true)) +
        field('Name of the trust', text('trustName', 'For example, The Alvarez Family Trust'), 'Type it exactly as it appears on the trust, starting with \u201cThe\u201d (for example, \u201cThe Alvarez Family Trust\u201d) if the trust\u2019s name begins that way.') +
        (handOrig(answers) ? HAND_DATE_NOTE : field('Date the trust was originally signed', '<input class="input" type="date" data-k="origTrustDate" value="' + val(answers.origTrustDate) + '">')) +
        field('Has the trust been restated since then?', pills('trustRestated', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.trustRestated === 'yes' && handRest(answers) ? HAND_DATE_NOTE : '') + (answers.trustRestated === 'yes' && !handRest(answers) ? field('Date of the most recent restatement', '<input class="input" type="date" data-k="restatementDate" value="' + val(answers.restatementDate) + '">') : '');
    },
    trustmakers: function () {
      var h = stepHead('Trustmakers', '');
      if (answers.trustType === 'JOINT') {
        h += field('First Trustmaker’s full legal name', text('tm1Name', ''));
        h += field('Second Trustmaker’s full legal name', text('tm2Name', ''));
      } else {
        h += field('Trustmaker’s full legal name', text('tm1Name', ''));
        if (assignAsksSpouse(answers)) {
          h += field('Are you married or in a registered domestic partnership?', pills('spouseMarried', [['yes', 'Yes'], ['no', 'No']], true),
            'In ' + esc(answers.state) + ', property you own with your spouse may need your spouse\u2019s consent to move into your trust. If you are married, your document includes a short consent for your spouse to sign. It does not change who owns what.');
          if (answers.spouseMarried === 'yes') h += field('Your spouse\u2019s or partner\u2019s full legal name', text('spouseName', ''));
        }
      }
      return h;
    },
    revocability: function () {
      return stepHead('Is the trust revocable?', 'This is about the trust receiving the property, not this Assignment itself.') +
        field('Right now, is the trust...', pills('revocability', [['FULLY_REVOCABLE', 'Fully revocable'], ['PARTIALLY_REVOCABLE', 'Revocable as to part, irrevocable as to the rest'], ['IRREVOCABLE', 'Irrevocable']], true));
    },
    property: function () {
      return stepHead('Specific property (optional)', 'This Assignment already covers your personal property in general. Items listed here are named individually.') +
        (answers.state === 'New York' ? '<p class="hint">New York law treats personal property as moved into a trust only if it is described with particularity, for example “Steinway piano, serial no. 12345” or “all jewelry kept in my bedroom safe.”</p>' : '') +
        field('Is there specific property you want to list by name?', pills('hasProperty', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasProperty === 'yes' ? field('Property', '<div class="rowset">' + answers.property.map(function (p, i) {
          return '<div class="rowitem"><input class="input" data-list="property" data-i="' + i + '" data-f="description" value="' + val(p.description) + '" placeholder="For example, my grandmother’s writing desk">' +
            rm('property', i, 'item ' + (i + 1), answers.property.length > 1) + '</div>';
        }).join('') + '</div>' + addBtn('property', '+ Add another item')) : '');
    },
    notary: function () {
      if (answers.state === 'Louisiana') return stepHead('Notary and two witnesses', 'In Louisiana, a gift of property to a trust must be made by authentic act: you sign in front of a notary and two witnesses, and the trustee signs to accept it. Your document includes that page.');
      return stepHead('Notarization', 'No state requires this document to be notarized. Some banks, brokerages and title companies ask for a notarized signature. A notary section is optional.') +
        field('Add an optional notary acknowledgment page?', pills('wantsNotary', [['yes', 'Yes'], ['no', 'No — just the signature']], true));
    },
    signing: function () {
      return stepHead('Signing', '') +
        signCountyField('') +
        signDateField();
    },
    review: function () {
      var v = buildVarsAssignment(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      return stepHead('Your Assignment is ready to review', 'Read every word, then download the PDF, print it and sign — no witness or notary is required unless you chose to add one.') +
        '<div class="sum">' +
        row('Trust name', esc(v.trust_name), 'start') +
        row('State', esc(v.state), 'start') +
        row('Trustmaker(s)', [v.tm1_name, v.tm2_name].filter(Boolean).map(esc).join(' and '), 'trustmakers') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateAssignment(id) {
    var a = answers, e = [], st = states.map[a.state];
    if (id === 'start') {
      if (!st) e.push('Choose your state.');
      if (!clean(a.trustName)) e.push('Name the trust.');
      if (!a.origTrustDate && !handOrig(a)) e.push('Enter the date the trust was originally signed.');
      if (!a.trustRestated) e.push('Answer whether the trust has been restated.');
      if (a.trustRestated === 'yes' && !a.restatementDate && !handRest(a)) e.push('Enter the date of the most recent restatement.');
    } else if (id === 'trustmakers') {
      if (!clean(a.tm1Name)) e.push(a.trustType === 'JOINT' ? 'Enter the first Trustmaker’s full legal name.' : 'Enter the Trustmaker’s full legal name.');
      if (a.trustType === 'JOINT' && !clean(a.tm2Name)) e.push('Enter the second Trustmaker’s full legal name.');
      if (assignAsksSpouse(a) && !a.spouseMarried) e.push('Answer whether you are married or in a registered domestic partnership.');
      if (assignAsksSpouse(a) && a.spouseMarried === 'yes' && !clean(a.spouseName)) e.push('Enter your spouse\u2019s or partner\u2019s full legal name.');
    } else if (id === 'revocability') {
      if (!a.revocability) e.push('Answer whether the trust is revocable.');
    } else if (id === 'property') {
      if (!a.hasProperty) e.push('Answer whether you want to list specific property.');
      /* New York: the property list is required (19 Oct 2026) */
      if (a.state === 'New York' && a.hasProperty !== 'yes') e.push('In New York, list the items of real value you are moving into your trust.');
    } else if (id === 'notary') {
      if (!a.wantsNotary && a.state !== 'Louisiana') e.push('Answer whether you want the optional notary page.');
    } else if (id === 'signing') {
      if (!clean(a.signingCounty)) e.push('Enter the county where you’ll sign.');
    }
    return e;
  }

  /* ---------- FINAL WISHES ---------- */
  /* Final Wishes is a statement of wishes only (19 Oct 2026): it appoints no one, so every state is offered */
  var UNOFFERED_FINALWISHES_STATES = {};
  var EMPTY_FINALWISHES = {
    state: '', signingDate: '', fwNotary: '', fwRoute: '',
    name: '',
    disposition: '', dispositionOtherText: '',
    hasLocation: '', location: '',
    hasRemainsDetails: '', remainsDetails: '',
    service: '', hasServiceDetails: '', serviceDetails: '',
    hasPersonalRequests: '', personalRequests: '',
    hasPrepaid: '', provider: '', providerLocation: '', reference: '',
    hasDocumentLocation: '', documentLocation: '',
    hasAgent: '', agentName: '', hasAltAgent: '', altAgentName: ''
  };
  var ROWS_FINALWISHES = {};
  var STEPS_FINALWISHES = [
    { id: 'start', label: 'Your state' },
    { id: 'you', label: 'About you' },
    { id: 'disposition', label: 'Disposition of remains' },
    { id: 'service', label: 'Funeral or memorial' },
    { id: 'personal', label: 'Personal requests' },
    { id: 'prearrangements', label: 'Prearrangements' },
    { id: 'signing', label: 'Signing' },
    { id: 'review', label: 'Review and sign' }
  ];
  function buildVarsFinalWishes(a, states, settings) {
    var v = {}, st = states.map[a.state] || null;
    v.state = st ? st.name : '';
    v.signing_state = v.state ? trustSlug(v.state) : '';
    v.signing_date = a.signingDate ? longDate(a.signingDate) : '';
    v.name = clean(a.name);
    v.has_disposition = !!a.disposition;
    v.disposition = a.disposition || '';
    v.disposition_other_text = clean(a.dispositionOtherText);
    v.has_location = a.hasLocation === 'yes' && !!clean(a.location);
    v.location = clean(a.location);
    v.has_remains_details = a.hasRemainsDetails === 'yes' && !!clean(a.remainsDetails);
    v.remains_details = clean(a.remainsDetails);
    v.has_service = !!a.service;
    v.service = a.service || '';
    v.has_service_details = a.hasServiceDetails === 'yes' && !!clean(a.serviceDetails);
    v.service_details = clean(a.serviceDetails);
    v.has_personal_requests = a.hasPersonalRequests === 'yes' && !!clean(a.personalRequests);
    v.personal_requests = clean(a.personalRequests);
    v.has_prepaid = a.hasPrepaid === 'yes' && !!clean(a.provider);
    v.provider = clean(a.provider);
    v.provider_location = clean(a.providerLocation);
    v.reference = clean(a.reference);
    v.has_document_location = a.hasDocumentLocation === 'yes' && !!clean(a.documentLocation);
    v.document_location = clean(a.documentLocation);
    /* no appointment and no state signing section any more: the person signs and dates it */
    v.has_agent = false;
    v.no_agent = false;
    v.agent_name = clean(a.agentName);
    v.has_alt_agent = v.has_agent && a.hasAltAgent === 'yes' && !!clean(a.altAgentName);
    v.alt_agent_name = clean(a.altAgentName);
    v.state_note = st ? st.note : '';
    v.has_prepaid_or_records = v.has_prepaid || v.has_document_location;
    v.fw_exec = false; v.fw_witness = false;
    v.state_note = '';
    return v;
  }
  /* Final Wishes signing steps say exactly who must be there (8 Oct 2026). They're read from the person's own
     signing section (finalwishes_execution in will/finalwishes-state-text.js, rendered with their answers), so
     they always match the document: each "Witness 1/2" block is a witness, a notary section means a
     notary, and an "...Acceptance" block is signed by the person named. Nothing to keep in step by hand. */
  function fwSigningFacts(v) {
    var sh = (window.FINALWISHES_SHARED || {}).finalwishes_execution;
    if (!sh || !v.signing_state) return;
    var lines = !v.fw_exec ? [] : renderNodes(parseTemplate(sh).nodes, v).split('\n').map(function (l) { return l.replace(/[\u0000-\u001f]/g, '').trim(); });
    var w = lines.filter(function (l) { return /^@sub\s+Witness\s+\d+\b/i.test(l); }).length;
    /* a notary section: a "Notary Public" line, a notary heading, or "...before me" (California's form has no "Notary Public:" line) */
    var n = lines.some(function (l) { return /^@line\s+Notary Public\b/i.test(l) || /^@sub\b.*\bNotar/i.test(l) || /\bbefore me\b/i.test(l); });
    var acc = lines.some(function (l) { return /^@sub\b.*\bAcceptance\b/i.test(l); });
    var count = ['', 'one adult witness', 'two adult witnesses', 'three adult witnesses'][w] || w + ' adult witnesses';
    if (w && n) {
      v.fw_who = count + ' and a notary public, all at the same time.';
      v.fw_when = 'sign and date it in front of everyone. ' + (w === 1 ? 'The witness then signs the witness section' : 'Each witness then signs the witness section') + ', and the notary completes the notary section.';
    } else if (w) {
      v.fw_who = (w === 1 ? count : count + ', at the same time') + '. No notary is needed.';
      v.fw_when = 'sign and date it in front of ' + (w === 1 ? 'your witness. The witness then fills in the witness section.' : 'both witnesses. Each witness then fills in the witness section.');
    } else if (n) {
      v.fw_who = 'a notary public. No witnesses are needed.';
      v.fw_when = 'sign and date it in front of the notary, who then completes the notary section. Bring a photo ID.';
    } else {
      v.fw_who = 'no one else. Your signature and the date are enough.';
      v.fw_when = 'sign and date it.';
    }
    v.fw_witness_note = w > 0 && v.has_agent;
    v.fw_accept = acc ? (v.has_alt_agent ? v.agent_name + ' and ' + v.alt_agent_name + ' each sign their acceptance section in your document.' : v.agent_name + ' signs the acceptance section in your document.') : '';
  }
  /* states where Final Wishes needs only the person's signature and date, and the notary section is optional: the person chooses whether to
     include it. Witness-or-notary states and notary-required states are not on this list. */
  var FW_NOTARY_OPTIONAL = { 'Alabama': 1, 'California': 1, 'Delaware': 1, 'District of Columbia': 1, 'Florida': 1, 'Kansas': 1, 'Maine': 1,
    'Massachusetts': 1, 'Missouri': 1, 'New Hampshire': 1, 'New Jersey': 1, 'North Dakota': 1, 'Pennsylvania': 1, 'Wyoming': 1 };
  /* states where Final Wishes can be signed EITHER before a notary OR before witnesses (number = witnesses needed):
     the person chooses, and the document prints only that section (the witness sections and their statutes are
     in will/finalwishes-state-text.js). Iowa's signing section exists only when a designee is named. */
  var FW_WITNESS_OPTION = { 'Arizona': 1, 'Colorado': 1, 'Iowa': 2, 'Michigan': 2, 'New Mexico': 2, 'Ohio': 2, 'Oregon': 2,
    'Tennessee': 2, 'Utah': 2, 'Wisconsin': 2 };
  /* of those, states where a notary or witness is optional too: a third choice, signing alone */
  var FW_SELF_OK = { 'Colorado': 1 };
  function fwRouteAsked(a, hasAgent) {
    if (!FW_WITNESS_OPTION[a.state]) return false;
    if (a.state === 'Iowa') return hasAgent === undefined ? (!FW_NO_AGENT_STATES[a.state] && a.hasAgent === 'yes' && !!clean(a.agentName)) : hasAgent;
    return true;
  }
  /* states where Final Wishes states wishes only and does not appoint anyone: the law there requires a
     specific form for that appointment, so the "name someone" question is replaced by this explanation */
  var FW_NO_AGENT_STATES = {
    'New Jersey': 'In New Jersey, the person who controls your funeral and burial arrangements must be appointed in the form New Jersey law prescribes, so this document records your wishes only and doesn’t appoint anyone. To name that person, talk to a New Jersey funeral home or attorney about the state’s appointment form, or name them in your will.'
  };
  var RENDER_FINALWISHES = {
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('First, where do you live?', '') +
        field('State', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        (UNOFFERED_FINALWISHES_STATES[answers.state] ? '<p class="hint">We can’t offer Final Wishes in ' + esc(answers.state) + ' yet — that state’s own rules for this kind of document need a specific state-prescribed form or route that isn’t available here. Talk to a local attorney, or a funeral home familiar with ' + esc(answers.state) + ' law, about your options.</p>' : '');
    },
    you: function () {
      return stepHead('About you', '') +
        field('Your full legal name', text('name', '', { auto: 'off' }));
    },
    disposition: function () {
      return stepHead('Disposition of remains', 'What happens to your body. This is optional — you can leave it to whoever is authorized to decide.') +
        field('Your preference', pills('disposition', [['BURIAL', 'Burial'], ['CREMATION', 'Cremation'], ['GREEN_BURIAL', 'Natural or green burial'], ['DONATION', 'Body donation'], ['OTHER', 'Something else'], ['NO_PREFERENCE', 'No preference — I leave it to them']], true)) +
        (answers.disposition === 'OTHER' ? field('Describe your preference', text('dispositionOtherText', '')) : '') +
        field('Is there a place you’d like this to happen? (optional)', pills('hasLocation', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasLocation === 'yes' ? field('Place', text('location', 'For example, Oakwood Cemetery in Springfield')) : '') +
        field('Any other instructions about your remains? (optional)', pills('hasRemainsDetails', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasRemainsDetails === 'yes' ? field('Instructions', text('remainsDetails', '')) : '');
    },
    service: function () {
      return stepHead('Funeral, memorial, or celebration of life', 'Optional.') +
        field('Your preference', pills('service', [['FUNERAL', 'Funeral service'], ['MEMORIAL', 'Memorial service'], ['CELEBRATION', 'Celebration of life'], ['NONE', 'No formal service'], ['NO_PREFERENCE', 'No preference — I leave it to them']], true)) +
        field('Any other wishes about a service or gathering? (optional)', pills('hasServiceDetails', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasServiceDetails === 'yes' ? field('Details', text('serviceDetails', '')) : '');
    },
    personal: function () {
      return stepHead('Personal requests', 'Anything else you want said or done — music, readings, who’s invited, and so on. Optional.') +
        field('Do you have personal requests to add?', pills('hasPersonalRequests', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasPersonalRequests === 'yes' ? field('Requests', text('personalRequests', '')) : '');
    },
    prearrangements: function () {
      return stepHead('Prearrangements and records', 'Optional — only if you’ve already made or prepaid arrangements.') +
        field('Have you made or prepaid any arrangements?', pills('hasPrepaid', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasPrepaid === 'yes' ? field('Provider', text('provider', 'Funeral home, cemetery, or other provider')) : '') +
        (answers.hasPrepaid === 'yes' ? field('Provider’s location', text('providerLocation', '')) : '') +
        (answers.hasPrepaid === 'yes' ? field('Reference or contract number (optional)', text('reference', '')) : '') +
        field('Are there supporting records someone should know where to find?', pills('hasDocumentLocation', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasDocumentLocation === 'yes' ? field('Where they’re located', text('documentLocation', '')) : '');
    },
    agent: function () {
      if (FW_NO_AGENT_STATES[answers.state]) return stepHead('Who is authorized to decide', '') +
        '<p class="hint">' + FW_NO_AGENT_STATES[answers.state] + '</p>';
      return stepHead('Who is authorized to decide', 'Optional. To the extent your state allows it, you can name someone to control disposition of your remains and carry out these wishes.') +
        field('Do you want to name that person here?', pills('hasAgent', [['yes', 'Yes'], ['no', 'No — leave it to applicable law']], true)) +
        (answers.hasAgent === 'yes' ? field('Their full legal name', text('agentName', '')) : '') +
        (answers.hasAgent === 'yes' ? field('Name a backup, in case they can’t or won’t serve? (optional)', pills('hasAltAgent', [['yes', 'Yes'], ['no', 'No']], true)) : '') +
        (answers.hasAgent === 'yes' && answers.hasAltAgent === 'yes' ? field('Backup’s full legal name', text('altAgentName', '')) : '');
    },
    signing: function () {
      return stepHead('Signing', 'You sign and date your Final Wishes yourself. No witnesses or notary are needed.') + signDateField();
    },
    review: function () {
      var v = buildVarsFinalWishes(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      return stepHead('Your Final Wishes are ready to review', 'Read every word, then follow your signing steps.') +
        '<div class="sum">' +
        row('Your name', esc(v.name), 'you') +
        row('State', esc(v.state), 'start') +
        row('Disposition preference', esc(v.disposition || ''), 'disposition') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateFinalWishes(id) {
    var a = answers, e = [], st = states.map[a.state];
    if (id === 'start') {
      if (!st) e.push('Choose your state.');
      else if (UNOFFERED_FINALWISHES_STATES[a.state]) e.push('We can’t offer Final Wishes in ' + a.state + ' yet.');
    } else if (id === 'you') {
      if (clean(a.name).length < 2) e.push('Enter your full legal name.');
    } else if (id === 'disposition') {
      if (!a.disposition) e.push('Choose a disposition preference, or “No preference.”');
      if (a.disposition === 'OTHER' && !clean(a.dispositionOtherText)) e.push('Describe your preference, or choose a different option.');
      if (a.hasLocation === 'yes' && !clean(a.location)) e.push('Enter a place, or answer No.');
      if (a.hasRemainsDetails === 'yes' && !clean(a.remainsDetails)) e.push('Enter your additional instructions, or answer No.');
    } else if (id === 'service') {
      if (!a.service) e.push('Choose a service preference, or “No preference.”');
      if (a.hasServiceDetails === 'yes' && !clean(a.serviceDetails)) e.push('Enter your additional wishes, or answer No.');
    } else if (id === 'personal') {
      if (a.hasPersonalRequests === 'yes' && !clean(a.personalRequests)) e.push('Enter your requests, or answer No.');
    } else if (id === 'prearrangements') {
      if (a.hasPrepaid === 'yes' && !clean(a.provider)) e.push('Enter the provider, or answer No.');
      if (a.hasDocumentLocation === 'yes' && !clean(a.documentLocation)) e.push('Enter where the records are located, or answer No.');
    } else if (id === 'agent') {
      if (FW_NO_AGENT_STATES[a.state]) return e;
      if (!a.hasAgent) e.push('Answer whether you want to name someone here.');
      if (a.hasAgent === 'yes' && !clean(a.agentName)) e.push('Enter that person’s full legal name.');
      if (a.hasAgent === 'yes' && a.hasAltAgent === 'yes' && !clean(a.altAgentName)) e.push('Enter the backup’s full legal name, or answer No.');
    } else if (id === 'signing') {
    }
    return e;
  }

  /* ---------- IMPORTANT CONTACTS ---------- */
  var EMPTY_CONTACTS = {
    name: '',
    contacts: [{ name: '', relationship: '', phone: '', email: '' }]
  };
  var ROWS_CONTACTS = {
    contacts: { name: '', relationship: '', phone: '', email: '' }
  };
  var STEPS_CONTACTS = [
    { id: 'contacts', label: 'Your contacts' },
    { id: 'review', label: 'Review and download' }
  ];
  function buildVarsContacts(a, states, settings) {
    var v = {};
    v.name = clean(a.name);
    v.contacts = (a.contacts || []).map(function (c) {
      return {
        contact_name: clean(c.name),
        relationship: clean(c.relationship),
        has_relationship: !!clean(c.relationship),
        phone: clean(c.phone),
        has_phone: !!clean(c.phone),
        email: clean(c.email),
        has_email: !!clean(c.email)
      };
    }).filter(function (c) { return c.contact_name; });
    v.has_contacts = v.contacts.length > 0;
    return v;
  }
  var CONTACT_PLACEHOLDERS = ['Estate attorney', 'Executor', 'Primary doctor', 'Sister', 'Financial advisor'];
  var RENDER_CONTACTS = {
    contacts: function () {
      return stepHead('Your important contacts', 'Anyone who handles your affairs might need to reach them — professionals, people named in your documents, and close family.') +
        field('Prepared for', text('name', '', { auto: 'off' })) +
        field('Contacts', '<div class="rowset">' + answers.contacts.map(function (c, i) {
          var ph = CONTACT_PLACEHOLDERS[i % CONTACT_PLACEHOLDERS.length];
          return '<div class="rowitem grid4"><input class="input" data-list="contacts" data-i="' + i + '" data-f="name" value="' + val(c.name) + '" placeholder="Name (' + ph + ')">' +
            '<input class="input" data-list="contacts" data-i="' + i + '" data-f="relationship" value="' + val(c.relationship) + '" placeholder="Relationship">' +
            '<input class="input" data-list="contacts" data-i="' + i + '" data-f="phone" value="' + val(c.phone) + '" placeholder="Phone" type="tel">' +
            '<input class="input" data-list="contacts" data-i="' + i + '" data-f="email" value="' + val(c.email) + '" placeholder="Email" type="email">' +
            rm('contacts', i, 'contact ' + (i + 1), answers.contacts.length > 1) + '</div>';
        }).join('') + '</div>' + addBtn('contacts', '+ Add another contact'), 'A name is all that’s required for each row — fill in whatever else you have.');
    },
    review: function () {
      var v = buildVarsContacts(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      return stepHead('Your Important Contacts list is ready', 'Download the PDF, print it, and keep it with your other documents.') +
        '<div class="sum">' +
        '<div class="sum-row"><div><span class="sum-l">Prepared for</span><span class="sum-v">' + (esc(v.name) || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="contacts">Change</button></div>' +
        '<div class="sum-row"><div><span class="sum-l">Contacts listed</span><span class="sum-v">' + v.contacts.length + '</span></div><button type="button" class="link" data-goto="contacts">Change</button></div></div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateContacts(id) {
    var a = answers, e = [];
    if (id === 'contacts') {
      if (clean(a.name).length < 2) e.push('Tell us who this list is prepared for.');
      if (!(a.contacts || []).some(function (c) { return clean(c.name); })) e.push('Add at least one contact.');
      (a.contacts || []).forEach(function (c, i) {
        var who = clean(c.name) || 'contact ' + (i + 1);
        var phone = clean(c.phone), email = clean(c.email);
        if (phone && !isCompletePhone(phone)) e.push('The phone number for ' + who + ' looks incomplete.');
        if (email && !isCompleteEmail(email)) e.push('The email address for ' + who + ' looks incomplete.');
      });
    }
    return e;
  }


  /* ---------- SCHEDULE A (TRUST PROPERTY), as its own document ---------- */
  var EMPTY_SCHEDA = {
    state: '', spouseMarried: '', spouseName: '',
    trustType: 'SINGLE',
    trustName: '', origTrustDate: '', trustRestated: '', restatementDate: '',
    tm1Name: '', tm2Name: '', signingDate: '',
    assetRealProperty: '', realProperty: [{ address: '', ownership: '', countyState: '', deedReference: '' }],
    assetBank: '', bankAccounts: [{ institution: '', type: '', last4: '', ownership: '' }],
    assetBrokerage: '', brokerageAccounts: [{ institution: '', type: '', last4: '', ownership: '' }],
    assetBusiness: '', businessInterests: [{ name: '', interest: '', state: '', ownership: '' }],
    assetTangible: ''
  };
  var ROWS_SCHEDA = {
    realProperty: { address: '', ownership: '', countyState: '', deedReference: '' },
    bankAccounts: { institution: '', type: '', last4: '', ownership: '' },
    brokerageAccounts: { institution: '', type: '', last4: '', ownership: '' },
    businessInterests: { name: '', interest: '', state: '', ownership: '' }
  };
  var STEPS_SCHEDA = [
    { id: 'start', label: 'Your trust' },
    { id: 'trustmakers', label: 'Trustmakers' },
    { id: 'assets', label: 'Trust property' },
    { id: 'review', label: 'Review and sign' }
  ];
  function buildVarsScheduleA(a, states, settings) {
    var v = {}, st = states.map[a.state] || null;
    v.state = st ? st.name : ''; v.signing_state = v.state ? trustSlug(v.state) : '';
    /* same transfer rules as the Assignment (19 Oct 2026): a spouse's consent in community property states, and
       Louisiana's authentic act, because Schedule A also assigns the listed property to the Trustee */
    v.spouse_consent = assignAsksSpouse(a) && a.spouseMarried === 'yes' && !!clean(a.spouseName);
    v.spouse_name = clean(a.spouseName);
    v.la_act = v.state === 'Louisiana';
    v.trust_type = a.trustType === 'JOINT' ? 'JOINT' : 'SINGLE';
    v.trust_name = capThe(clean(a.trustName)); v.the_trust_name = theTrust(v.trust_name);
    v.orig_trust_date = a.origTrustDate ? longDate(a.origTrustDate) : '';
    v.trust_restated = a.trustRestated === 'yes';
    v.restatement_date = a.restatementDate ? longDate(a.restatementDate) : '';
    v.tm1_name = clean(a.tm1Name);
    v.tm2_name = clean(a.tm2Name);
    v.asset_real_property = a.assetRealProperty === 'yes';
    v.real_property = (a.realProperty || []).map(function (p) {
      return { real_property_address: clean(p.address), real_property_ownership: clean(p.ownership), real_property_county_state: clean(p.countyState), real_property_deed_reference: clean(p.deedReference) };
    }).filter(function (p) { return p.real_property_address; });
    v.asset_bank = a.assetBank === 'yes';
    v.bank_accounts = (a.bankAccounts || []).map(function (p) {
      return { bank_institution: clean(p.institution), bank_type: clean(p.type), bank_last4: clean(p.last4), bank_ownership: clean(p.ownership) };
    }).filter(function (p) { return p.bank_institution; });
    v.asset_brokerage = a.assetBrokerage === 'yes';
    v.brokerage_accounts = (a.brokerageAccounts || []).map(function (p) {
      return { brokerage_institution: clean(p.institution), brokerage_type: clean(p.type), brokerage_last4: clean(p.last4), brokerage_ownership: clean(p.ownership) };
    }).filter(function (p) { return p.brokerage_institution; });
    v.asset_business = a.assetBusiness === 'yes';
    v.business_interests = (a.businessInterests || []).map(function (p) {
      return { business_name: clean(p.name), business_interest: clean(p.interest), business_state: clean(p.state), business_ownership: clean(p.ownership) };
    }).filter(function (p) { return p.business_name; });
    v.asset_tangible = true;   /* household goods are always listed on Schedule A */
    return v;
  }
  var RENDER_SCHEDA = {
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('First, tell us about your trust', 'Schedule A belongs to a trust you already have, so we need its name and date to identify it.') +
        field('State where you live', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        field('Is this a single-trustmaker trust or a joint trust?', pills('trustType', [['SINGLE', 'Single trustmaker'], ['JOINT', 'Joint (married couple or partners)']], true)) +
        field('Name of the trust', text('trustName', 'For example, The Alvarez Family Trust'), 'Type it exactly as it appears on the trust, starting with \u201cThe\u201d (for example, \u201cThe Alvarez Family Trust\u201d) if the trust\u2019s name begins that way.') +
        (handOrig(answers) ? HAND_DATE_NOTE : field('Date the trust was originally signed', '<input class="input" type="date" data-k="origTrustDate" value="' + val(answers.origTrustDate) + '">')) +
        field('Has the trust been restated since then?', pills('trustRestated', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.trustRestated === 'yes' && handRest(answers) ? HAND_DATE_NOTE : '') + (answers.trustRestated === 'yes' && !handRest(answers) ? field('Date of the most recent restatement', '<input class="input" type="date" data-k="restatementDate" value="' + val(answers.restatementDate) + '">') : '');
    },
    trustmakers: function () {
      var h = stepHead('Trustmakers', '');
      if (answers.trustType === 'JOINT') {
        h += field('First Trustmaker’s full legal name', text('tm1Name', ''));
        h += field('Second Trustmaker’s full legal name', text('tm2Name', ''));
      } else {
        h += field('Trustmaker’s full legal name', text('tm1Name', ''));
        if (assignAsksSpouse(answers)) {
          h += field('Are you married or in a registered domestic partnership?', pills('spouseMarried', [['yes', 'Yes'], ['no', 'No']], true),
            'In ' + esc(answers.state) + ', property you own with your spouse may need your spouse\u2019s consent to move into your trust. If you are married, your Schedule A includes a short consent for your spouse to sign. It does not change who owns what.');
          if (answers.spouseMarried === 'yes') h += field('Your spouse\u2019s or partner\u2019s full legal name', text('spouseName', ''));
        }
      }
      h += signDateField();   /* the date Schedule A is signed (Greg, 30 Nov 2026) */
      return h;
    },
    assets: function () {
      function assetBlock(flagKey, label, listKey, cols) {
        var h = field(label, pills(flagKey, [['yes', 'Yes'], ['no', 'No']], true));
        if (answers[flagKey] === 'yes') {
          h += '<div class="rowset">' + answers[listKey].map(function (row, i) {
            /* one labeled box per line, so each answer stays identifiable after the example text disappears */
            return '<div class="rowitem fields">' + cols.map(function (c) {
              return '<label class="af"><span>' + c.lab + '</span><input class="input" data-list="' + listKey + '" data-i="' + i + '" data-f="' + c.f + '" value="' + val(row[c.f]) + '" placeholder="' + c.ph + '"></label>';
            }).join('') + rm(listKey, i, label.toLowerCase() + ' ' + (i + 1), answers[listKey].length > 1) + '</div>';
          }).join('') + '</div>' + addBtn(listKey, '+ Add another');
        }
        return h;
      }
      return stepHead('What is in your trust?', 'List what you have placed in the trust, or plan to. Listing something here doesn’t replace a deed or an account change. Never enter a full account number.') +
        assetBlock('assetRealProperty', 'Real estate', 'realProperty', [{ f: 'address', lab: 'Property address', ph: '' }, { f: 'ownership', lab: 'Ownership', ph: 'e.g., sole owner' }, { f: 'countyState', lab: 'County and state', ph: 'e.g., Maricopa County, Arizona' }, { f: 'deedReference', lab: 'Description (optional)', ph: 'e.g., personal residence, or a parcel number' }]) +
        assetBlock('assetBank', 'Bank or credit union accounts', 'bankAccounts', [{ f: 'institution', lab: 'Bank or company', ph: '' }, { f: 'type', lab: 'Account type', ph: 'e.g., checking or savings' }, { f: 'last4', lab: 'Last 4 digits only', ph: 'never the full number' }, { f: 'ownership', lab: 'Ownership', ph: 'e.g., sole owner' }]) +
        assetBlock('assetBrokerage', 'Investment or brokerage accounts', 'brokerageAccounts', [{ f: 'institution', lab: 'Bank or company', ph: '' }, { f: 'type', lab: 'Account type', ph: 'e.g., individual brokerage' }, { f: 'last4', lab: 'Last 4 digits only', ph: 'never the full number' }, { f: 'ownership', lab: 'Ownership', ph: 'e.g., sole owner' }]) +
        assetBlock('assetBusiness', 'Business interests', 'businessInterests', [{ f: 'name', lab: 'Business name', ph: '' }, { f: 'interest', lab: 'Your interest', ph: 'e.g., 50% member' }, { f: 'state', lab: 'State where it was formed', ph: '' }, { f: 'ownership', lab: 'Ownership', ph: 'e.g., sole owner' }]) +
        '<p class="hint"><strong>Household goods and other tangible personal property</strong> (furniture, jewelry, art, and similar belongings) are always included in Schedule A as a group.</p>';
    },
    review: function () {
      var v = buildVarsScheduleA(answers, states, tpl.settings);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      var counts = [];
      if (v.asset_real_property) counts.push(v.real_property.length + ' real estate');
      if (v.asset_bank) counts.push(v.bank_accounts.length + ' bank');
      if (v.asset_brokerage) counts.push(v.brokerage_accounts.length + ' investment');
      if (v.asset_business) counts.push(v.business_interests.length + ' business');
      if (v.asset_tangible) counts.push('household goods');
      return stepHead('Your Schedule A is ready to review', 'Read every word, then download the PDF, print it and sign. No witness or notary is required.') +
        '<div class="sum">' +
        row('Trust name', esc(v.trust_name), 'start') +
        row('Trustmaker(s)', [v.tm1_name, v.tm2_name].filter(Boolean).map(esc).join(' and '), 'trustmakers') +
        row('Property listed', esc(counts.join(', ')), 'assets') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateScheduleA(id) {
    var a = answers, e = [];
    if (id === 'start') {
      if (!a.state) e.push('Choose your state.');
      if (!clean(a.trustName)) e.push('Name the trust.');
      if (!a.origTrustDate && !handOrig(a)) e.push('Enter the date the trust was originally signed.');
      if (!a.trustRestated) e.push('Answer whether the trust has been restated.');
      if (a.trustRestated === 'yes' && !a.restatementDate && !handRest(a)) e.push('Enter the date of the most recent restatement.');
    } else if (id === 'trustmakers') {
      if (!clean(a.tm1Name)) e.push(a.trustType === 'JOINT' ? 'Enter the first Trustmaker’s full legal name.' : 'Enter the Trustmaker’s full legal name.');
      if (a.trustType === 'JOINT' && !clean(a.tm2Name)) e.push('Enter the second Trustmaker’s full legal name.');
      if (assignAsksSpouse(a) && !a.spouseMarried) e.push('Answer whether you are married or in a registered domestic partnership.');
      if (assignAsksSpouse(a) && a.spouseMarried === 'yes' && !clean(a.spouseName)) e.push('Enter your spouse\u2019s or partner\u2019s full legal name.');
    } else if (id === 'assets') {
      var groups = [['assetRealProperty', 'realProperty', 'address', 'real estate'], ['assetBank', 'bankAccounts', 'institution', 'bank account'], ['assetBrokerage', 'brokerageAccounts', 'institution', 'investment account'], ['assetBusiness', 'businessInterests', 'name', 'business']];
      var any = true;
      groups.forEach(function (g) {
        if (a[g[0]] === 'yes') {
          any = true;
          if (!(a[g[1]] || []).some(function (r) { return clean(r[g[2]]); })) e.push('Add at least one ' + g[3] + ', or answer No.');
        }
        if (!a[g[0]]) e.push('Answer whether you have a ' + g[3] + ' to list.');
      });
      if (!any && !e.length) e.push('Choose at least one kind of property to list.');
    }
    return e;
  }

  /* Louisiana's notarial testament must be signed by the testator at the end AND on every other separate
     page (La. Civ. Code art. 1577), so a Louisiana will or pour-over will gets a signature blank in the
     footer of every page */
  function laPageSign() { return answers && answers.state === 'Louisiana' ? 'Testator\u2019s signature: ____________________   ' : ''; }

  /* ---------- PET TRUST (20 Nov 2026) ---------- */
  /* A revocable trust for the care of the person's animals (petrust.html, will/petrust-template.js). It signs like the
     living trust (trust_execution in will/trust-state-text.js). PET_TRUST_LAW holds, for each state where it is offered,
     that state's statute on trusts for the care of animals: cite = the citation printed in the trust;
     cap = a time limit, printed after "the death of the last surviving Covered Animal" (for example ", or, if earlier,
     twenty-one (21) years after the Trustmaker's death"). A state missing from this list isn't offered. */
  /* sepEnforcer = the enforcer and trustee must be different people;
     needsRemainder = the trust must name who receives what's left; enforcerNote = an extra sentence for that state. */
  var PET_TRUST_LAW = {
    'Alaska': { cite: 'Alaska Statutes section 13.12.907' },
    'Arkansas': { cite: 'Arkansas Code section 28-73-408' },
    'Delaware': { cite: 'section 3555 of Title 12 of the Delaware Code' },
    'District of Columbia': { cite: 'D.C. Code section 19-1304.08' },
    'Hawaii': { cite: 'Hawaii Revised Statutes section 554D-408' },
    'Indiana': { cite: 'Indiana Code section 30-4-2-18' },
    'Iowa': { cite: 'Iowa Code section 633A.2105' },
    'Kansas': { cite: 'K.S.A. 58a-408' },
    'Maine': { cite: 'section 408 of Title 18-B of the Maine Revised Statutes' },
    'Maryland': { cite: 'section 14.5-407 of the Estates and Trusts Article of the Maryland Code' },
    'Massachusetts': { cite: 'section 408 of chapter 203E of the Massachusetts General Laws' },
    'Michigan': { cite: 'MCL 700.7408' },
    'Montana': { cite: 'Montana Code Annotated section 72-38-408' },
    'Nebraska': { cite: 'Neb. Rev. Stat. section 30-3834' },
    'Nevada': { cite: 'NRS 163.0075' },
    'New Mexico': { cite: 'NMSA 1978, section 46A-4-408' },
    'New York': { cite: 'section 7-8.1 of the New York Estates, Powers and Trusts Law' },
    'North Dakota': { cite: 'N.D.C.C. section 59-12-08' },
    'Oklahoma': { cite: 'section 199 of Title 60 of the Oklahoma Statutes', sepEnforcer: true, needsRemainder: true },
    'Oregon': { cite: 'ORS 130.185' },
    'South Carolina': { cite: 'S.C. Code section 62-7-408' },
    'South Dakota': { cite: 'SDCL 55-1-21 through 55-1-21.10', sepEnforcer: true },
    'Tennessee': { cite: 'Tenn. Code Ann. section 35-15-408', cap: ', or, if earlier, ninety (90) years after this Trust is created' },
    'Texas': { cite: 'section 112.037 of the Texas Property Code' },
    'Utah': { cite: 'Utah Code section 75-2-1001' },
    'Vermont': { cite: 'section 408 of Title 14A of the Vermont Statutes' },
    'Virginia': { cite: 'Va. Code section 64.2-726' },
    'Washington': { cite: 'chapter 11.118 RCW' },
    'West Virginia': { cite: 'W. Va. Code section 44D-4-408' },
    'Wisconsin': { cite: 'Wis. Stat. section 701.0408', enforcerNote: 'The Enforcer is the animal protector of this Trust under Wis. Stat. section 701.0408.' },
    'Wyoming': { cite: 'Wyo. Stat. section 4-10-409' }
  };
  var EMPTY_PETTRUST = {
    state: '', county: '', signingDate: '', ageOk: false, freeOk: false,
    name: '', trustName: '',
    animals: [{ name: '', kind: '', description: '' }],
    caregiver: '', hasAltCaregiver: '', altCaregiver: '',
    trustee: '', hasAltTrustee: '', altTrustee: '', trusteePaid: '',
    enforcer: '', hasAltEnforcer: '', altEnforcer: '',
    hasCare: '', careInstructions: '', hasVet: '', vet: '',
    hasCaregiverPay: '', caregiverPay: '', hasIntended: '', intendedAmount: '',
    finalCare: '', remainder: '', remainderName: '', hasAltRemainder: '', altRemainderName: ''
  };
  var ROWS_PETTRUST = { animals: { name: '', kind: '', description: '' } };
  var STEPS_PETTRUST = [
    { id: 'start', label: 'Where you live' },
    { id: 'about', label: 'About you' },
    { id: 'animals', label: 'Your animals' },
    { id: 'caregiver', label: 'Caregiver' },
    { id: 'trustee', label: 'Trustee' },
    { id: 'enforcer', label: 'Enforcer' },
    { id: 'care', label: 'Care instructions' },
    { id: 'money', label: 'Money for their care' },
    { id: 'ending', label: 'When the trust ends' },
    { id: 'signing', label: 'Signing' },
    { id: 'review', label: 'Review and sign' }
  ];
  function petLaw(state) { return PET_TRUST_LAW[state] || null; }
  function petTrustName(a) { var n = clean(a.trustName); return n || (clean(a.name) ? 'The ' + clean(a.name) + ' Pet Trust' : ''); }
  function buildVarsPetTrust(a, states) {
    var v = {}, st = states.map[a.state] || null, law = petLaw(a.state) || {};
    v.state = st ? st.name : '';
    v.signing_state = v.state ? trustSlug(v.state) : '';
    v.county = clean(a.county).replace(/\s+county$/i, '');
    v.county_state = [v.county ? v.county + ' County' : '', v.state].filter(Boolean).join(', ');
    v.signing_date = a.signingDate ? longDate(a.signingDate) : '';
    v.name = clean(a.name);
    v.trust_name = petTrustName(a);
    v.trust_starts_with_the = /^the\s/i.test(v.trust_name) ? 'YES' : 'NO';
    v.pet_statute = law.cite || 'the law of ' + (v.state || 'the Trustmaker’s state') + ' governing trusts for the care of animals';
    v.enforcer_note = law.enforcerNote || ''; v.has_enforcer_note = !!v.enforcer_note;
    v.duration_limit = law.cap || ''; v.has_duration_limit = !!v.duration_limit;
    v.initial_funding = 'ten dollars ($10.00)';
    v.animals = (a.animals || []).map(function (r) {
      var nm = clean(r.name), kind = clean(r.kind), d = clean(r.description);
      return { animal_line: nm + (kind ? ', ' + kind : '') + (d ? ' (' + d + ')' : '') + '.' };
    }).filter(function (r) { return r.animal_line.length > 1; });
    v.caregiver = clean(a.caregiver);
    v.alt_caregiver = clean(a.altCaregiver); v.has_alt_caregiver = a.hasAltCaregiver === 'yes' && !!v.alt_caregiver;
    v.trustee = clean(a.trustee);
    v.alt_trustee = clean(a.altTrustee); v.has_alt_trustee = a.hasAltTrustee === 'yes' && !!v.alt_trustee;
    v.trustee_paid = a.trusteePaid === 'yes';
    v.enforcer = clean(a.enforcer);
    v.alt_enforcer = clean(a.altEnforcer); v.has_alt_enforcer = a.hasAltEnforcer === 'yes' && !!v.alt_enforcer;
    v.care_instructions = clean(a.careInstructions); v.has_care_instructions = a.hasCare === 'yes' && !!v.care_instructions;
    v.vet = clean(a.vet); v.has_vet = a.hasVet === 'yes' && !!v.vet;
    v.caregiver_pay = money(a.caregiverPay); v.has_caregiver_pay = a.hasCaregiverPay === 'yes' && !!v.caregiver_pay;
    v.intended_amount = money(a.intendedAmount); v.has_intended_amount = a.hasIntended === 'yes' && !!v.intended_amount;
    v.final = a.finalCare || 'CAREGIVER';
    v.remainder = a.remainder || 'ESTATE';
    v.remainder_name = clean(a.remainderName);
    v.alt_remainder_name = clean(a.altRemainderName); v.has_alt_remainder = v.remainder === 'PERSON' && a.hasAltRemainder === 'yes' && !!v.alt_remainder_name;
    v.has_witness = !!TRUST_WITNESS_STATES[v.state];
    v.is_joint = false;
    return v;
  }
  function personAndBackup(k, label, hint, altK, hasAltK, altLabel) {
    return field(label, text(k, 'Full name'), hint) +
      field(altLabel, pills(hasAltK, [['yes', 'Yes'], ['no', 'No']], true)) +
      (answers[hasAltK] === 'yes' ? field('Backup’s full name', text(altK, 'Full name')) : '');
  }
  var RENDER_PETTRUST = {
    start: function () {
      var law = petLaw(answers.state);
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        var ok = (s.supported || s.closed) && (!!petLaw(s.name) || !!s.closed);
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (ok ? '' : ' disabled') + '>' + esc(s.name) + (ok ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('First, where do you live?', 'Your state’s law on trusts for the care of animals governs this trust.' + (answers.state && law ? ' In ' + answers.state + ', you’ll sign it in front of a notary' + (TRUST_WITNESS_STATES[answers.state] ? ' and two witnesses.' : '.') : '')) +
        field('State', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        (answers.state && !law && !(states.map[answers.state] || {}).closed ? '<p class="hint">We can’t offer a pet trust in ' + esc(answers.state) + ' yet.</p>' : '') +
        '<div class="checks">' +
        (ABOUT_OK ? '' : '<label class="check"><input type="checkbox" data-k="ageOk"' + (answers.ageOk ? ' checked' : '') + '><span>I am 18 or older.</span></label>' +
        '<label class="check"><input type="checkbox" data-k="freeOk"' + (answers.freeOk ? ' checked' : '') + '><span>I am creating this trust of my own free will.</span></label>') +
        '</div>';
    },
    about: function () {
      return stepHead('About you', 'You’re the Trustmaker, the person creating the trust. You also serve as its first trustee while you’re able to.') +
        field('Your full legal name', text('name', 'For example, Maria Elena Alvarez', { auto: 'off' })) +
        field('County where you live', countySelect('county')) +
        field('Name of the trust <em>(optional)</em>', text('trustName', clean(answers.name) ? 'The ' + clean(answers.name) + ' Pet Trust' : 'For example, The Maria Elena Alvarez Pet Trust'), 'Leave blank to use “The [your name] Pet Trust.”');
    },
    animals: function () {
      var rows = '<div class="rowset">' + answers.animals.map(function (r, i) {
        return '<div class="rowitem stack">' +
          '<input class="input" data-list="animals" data-i="' + i + '" data-f="name" value="' + val(r.name) + '" placeholder="Name, for example Max" aria-label="Animal ' + (i + 1) + ' name">' +
          '<input class="input" data-list="animals" data-i="' + i + '" data-f="kind" value="' + val(r.kind) + '" placeholder="Kind, for example a dog" aria-label="Animal ' + (i + 1) + ' kind">' +
          '<input class="input" data-list="animals" data-i="' + i + '" data-f="description" value="' + val(r.description) + '" placeholder="Description (optional)" aria-label="Animal ' + (i + 1) + ' description">' +
          rm('animals', i, 'animal ' + (i + 1), answers.animals.length > 1) + '</div>';
      }).join('') + '</div>';
      return stepHead('Your animals', 'List each animal the trust is for. A description, such as breed or markings, helps identify them.') +
        field('Animals', rows + addBtn('animals', '+ Add another animal')) +
        '<p class="hint">The trust also covers other animals you own when it takes effect, as ' + esc(answers.state || 'your state') + '’s law allows.</p>';
    },
    caregiver: function () {
      return stepHead('Who will care for your animals?', 'The caregiver takes your animals into their home. The trustee pays for their care from the trust.') +
        personAndBackup('caregiver', 'Caregiver’s full name', '', 'altCaregiver', 'hasAltCaregiver', 'Name a backup caregiver?');
    },
    trustee: function () {
      return stepHead('Who will manage the trust’s money?', 'The successor trustee takes over from you at your death or if you can’t manage your affairs, and pays for your animals’ care. The trustee and the caregiver can be the same person or different people.') +
        personAndBackup('trustee', 'Successor trustee’s full name', '', 'altTrustee', 'hasAltTrustee', 'Name a backup trustee?') +
        field('Should the trustee be paid for this work?', pills('trusteePaid', [['yes', 'Yes, reasonable pay'], ['no', 'No, expenses only']], true));
    },
    enforcer: function () {
      return stepHead('Who will make sure the trust is followed?', 'The enforcer receives the trustee’s yearly reports and can go to court if the money isn’t used for your animals. State pet trust laws provide for a person in this role.') +
        personAndBackup('enforcer', 'Enforcer’s full name', ((petLaw(answers.state) || {}).sepEnforcer ? 'In ' + esc(answers.state) + ', the enforcer and the trustee must be different people.' : 'The enforcer and the trustee can be the same person or different people.'), 'altEnforcer', 'hasAltEnforcer', 'Name a backup enforcer?');
    },
    care: function () {
      return stepHead('How should your animals be cared for?', 'Optional. Your instructions guide the caregiver and the trustee.') +
        field('Add care instructions?', pills('hasCare', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasCare === 'yes' ? field('Instructions', textarea('careInstructions', 'For example, diet, daily routine, medications, and whether to keep them together')) : '') +
        field('Name their veterinarian?', pills('hasVet', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasVet === 'yes' ? field('Veterinarian', text('vet', 'Name and clinic')) : '');
    },
    money: function () {
      var amt = function (k) { return '<span class="money"><b>$</b><input class="input" data-k="' + k + '" value="' + val(answers[k]) + '" placeholder="0" inputmode="decimal" autocomplete="off" aria-label="Amount in dollars"></span>'; };
      return stepHead('Money for their care', 'The trust always pays the reasonable costs of care, such as food, grooming, boarding and veterinary bills.') +
        field('Pay the caregiver a monthly amount for their time, too?', pills('hasCaregiverPay', [['yes', 'Yes'], ['no', 'No, costs of care only']], true)) +
        (answers.hasCaregiverPay === 'yes' ? field('Monthly amount', amt('caregiverPay')) : '') +
        field('State about how much you intend the trust to hold? <em>(optional)</em>', pills('hasIntended', [['yes', 'Yes'], ['no', 'No']], true),
          'This records your intent only. The trust holds what you actually put in it, or leave to it in your will or by beneficiary designation.') +
        (answers.hasIntended === 'yes' ? field('Amount', amt('intendedAmount')) : '');
    },
    ending: function () {
      return stepHead('When the trust ends', 'The trust ends when the last of your animals dies' + ((petLaw(answers.state) || {}).cap ? ', or earlier if ' + esc(answers.state) + '’s time limit is reached' : '') + '.') +
        field('Who receives any money left over?', pills('remainder', [['PERSON', 'A person'], ['CHARITY', 'A charity']].concat((petLaw(answers.state) || {}).needsRemainder ? [] : [['ESTATE', 'My living trust or estate']]), true), (petLaw(answers.state) || {}).needsRemainder ? esc(answers.state) + '’s law requires the trust to name who receives what’s left.' : 'With “My living trust or estate,” it goes to your revocable living trust if you have one, otherwise under your will, and if you have no will, to your heirs under state law. That same order applies if no person you name is living when the trust ends.') +
        (answers.remainder === 'PERSON' || answers.remainder === 'CHARITY' ? field(answers.remainder === 'CHARITY' ? 'Charity’s name' : 'Their full name', text('remainderName', answers.remainder === 'CHARITY' ? 'For example, Springfield Humane Society' : 'Full name')) : '') +
        (answers.remainder === 'PERSON' ? field('Name a backup, in case that person isn’t living?', pills('hasAltRemainder', [['yes', 'Yes'], ['no', 'No']], true)) : '') +
        (answers.remainder === 'PERSON' && answers.hasAltRemainder === 'yes' ? field('Backup’s full name', text('altRemainderName', 'Full name')) : '') +
        field('After an animal dies', pills('finalCare', [['BURIAL', 'Burial'], ['CREMATION', 'Cremation'], ['CAREGIVER', 'The caregiver decides']], true));
    },
    signing: function () {
      return stepHead('Signing', 'You sign in front of a notary' + (TRUST_WITNESS_STATES[answers.state] ? ' and two witnesses' : '') + '.') + signDateField();
    },
    review: function () {
      var v = buildVarsPetTrust(answers, states);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      return stepHead('Your pet trust is ready to review', 'Read every word, then follow your signing steps.') +
        '<div class="sum">' +
        row('Trust', esc(v.trust_name), 'about') +
        row('Lives in', esc(v.county_state), 'start') +
        row('Animals', esc(v.animals.map(function (x) { return x.animal_line.replace(/\.$/, ''); }).join('; ')), 'animals') +
        row('Caregiver', esc(v.caregiver), 'caregiver') +
        row('Successor trustee', esc(v.trustee), 'trustee') +
        row('Enforcer', esc(v.enforcer), 'enforcer') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validatePetTrust(id) {
    var a = answers, e = [], st = states.map[a.state];
    if (id === 'start') {
      if (!st) e.push('Choose your state.');
      else if (!st.supported || !petLaw(a.state)) e.push(st.note || 'We can’t offer a pet trust in that state yet.');
      if (!a.ageOk) e.push('Confirm that you are 18 or older.');
      if (!a.freeOk) e.push('Confirm that you are creating this trust of your own free will.');
    } else if (id === 'about') {
      if (clean(a.name).length < 2) e.push('Enter your full legal name.');
      if (!clean(a.county)) e.push('Choose the county where you live.');
    } else if (id === 'animals') {
      if (!(a.animals || []).some(function (r) { return clean(r.name) || clean(r.kind); })) e.push('List at least one animal.');
    } else if (id === 'caregiver') {
      if (!clean(a.caregiver)) e.push('Enter the caregiver’s name.');
      if (!a.hasAltCaregiver) e.push('Answer whether to name a backup caregiver.');
      if (a.hasAltCaregiver === 'yes' && !clean(a.altCaregiver)) e.push('Enter the backup caregiver’s name, or answer No.');
    } else if (id === 'trustee') {
      if (!clean(a.trustee)) e.push('Enter the successor trustee’s name.');
      if (!a.hasAltTrustee) e.push('Answer whether to name a backup trustee.');
      if (a.hasAltTrustee === 'yes' && !clean(a.altTrustee)) e.push('Enter the backup trustee’s name, or answer No.');
      if (!a.trusteePaid) e.push('Answer whether the trustee should be paid.');
    } else if (id === 'enforcer') {
      if (!clean(a.enforcer)) e.push('Enter the enforcer’s name.');
      if ((petLaw(a.state) || {}).sepEnforcer && clean(a.enforcer) && clean(a.enforcer).toLowerCase() === clean(a.trustee).toLowerCase()) e.push('In ' + a.state + ', the enforcer and the trustee must be different people.');
      if (!a.hasAltEnforcer) e.push('Answer whether to name a backup enforcer.');
      if (a.hasAltEnforcer === 'yes' && !clean(a.altEnforcer)) e.push('Enter the backup enforcer’s name, or answer No.');
    } else if (id === 'care') {
      if (a.hasCare === 'yes' && !clean(a.careInstructions)) e.push('Enter your care instructions, or answer No.');
      if (a.hasVet === 'yes' && !clean(a.vet)) e.push('Enter the veterinarian, or answer No.');
    } else if (id === 'money') {
      if (!a.hasCaregiverPay) e.push('Answer whether to pay the caregiver a monthly amount.');
      if (a.hasCaregiverPay === 'yes' && !money(a.caregiverPay)) e.push('Enter the monthly amount as a number, or answer No.');
      if (a.hasIntended === 'yes' && !money(a.intendedAmount)) e.push('Enter the amount as a number, or answer No.');
    } else if (id === 'ending') {
      if (!a.remainder) e.push('Choose who receives any money left over.');
      if (a.remainder === 'ESTATE' && (petLaw(a.state) || {}).needsRemainder) e.push('In ' + a.state + ', name a person or a charity to receive any money left over.');
      if ((a.remainder === 'PERSON' || a.remainder === 'CHARITY') && !clean(a.remainderName)) e.push(a.remainder === 'CHARITY' ? 'Enter the charity’s name.' : 'Enter the person’s name.');
      if (a.remainder === 'PERSON' && !a.hasAltRemainder) e.push('Answer whether to name a backup.');
      if (a.remainder === 'PERSON' && a.hasAltRemainder === 'yes' && !clean(a.altRemainderName)) e.push('Enter the backup’s name, or answer No.');
      if (!a.finalCare) e.push('Choose what happens after an animal dies.');
    }
    return e;
  }

  /* ---------- AMENDMENT TO A REVOCABLE TRUST (20 Nov 2026) ---------- */
  /* trust-amendment.html, will/trustamend-template.js. Amends any revocable trust the Trustmaker(s) may amend by a
     signed writing, with fixed kinds of change only. A trust made on this site fills in its own name, date and
     Trustmakers (applyTrustFacts). Signed like the living trust (trust_execution). $49 per trust. */
  var EMPTY_TRUSTAMEND = {
    state: '', county: '', signingDate: '', ageOk: false, freeOk: false, ageOkBoth: false, freeOkBoth: false, amendOk: false,
    origin: '', bothLiving: '', trustType: '', name1: '', name2: '',
    trustName: '', origTrustDate: '', trustRestated: '', restatementDate: '',
    hasPrior: '', priorAmendments: [{ date: '' }],
    tmIsTrustee: '', currentTrustee: '',
    doTrustee: false, doResidue: false, doAddGifts: false, doRemoveGifts: false,
    newTrustee: '', hasAltTrustee: '', altTrustee: '', keepPrior: '',
    beneficiaries: [{ name: '', share: '', backup: '' }], lapse: '',
    addGifts: [{ item: '', recipient: '' }], removeGifts: [{ item: '', recipient: '' }],
    doBackups: false, backups: [{ beneficiary: '', backup: '' }],
    doYoung: false, youngAge: '', youngTrustee: '', hasAltYoungTrustee: '', altYoungTrustee: '',
    doPets: false, petDescription: '', petCaretaker: '', hasPetAlt: '', petAltCaretaker: '', petGiftYes: '', petGift: '',
    doExclude: false, excluded: [{ name: '', rel: '' }]
  };
  var ROWS_TRUSTAMEND = { priorAmendments: { date: '' }, beneficiaries: { name: '', share: '', backup: '' }, addGifts: { item: '', recipient: '' }, removeGifts: { item: '', recipient: '' },
    backups: { beneficiary: '', backup: '' }, excluded: { name: '', rel: '' } };
  var STEPS_TRUSTAMEND = [
    { id: 'start', label: 'Where you live' },
    { id: 'trust', label: 'Your trust' },
    { id: 'changes', label: 'What you’re changing' },
    { id: 'trustee', label: 'Successor trustee', show: function (a) { return !!a.doTrustee; } },
    { id: 'residue', label: 'Who receives what’s left', show: function (a) { return !!a.doResidue; } },
    { id: 'gifts', label: 'Specific gifts', show: function (a) { return !!(a.doAddGifts || a.doRemoveGifts); } },
    { id: 'backups', label: 'Backup beneficiaries', show: function (a) { return !!a.doBackups && !a.doResidue; } },
    { id: 'young', label: 'Young beneficiaries', show: function (a) { return !!a.doYoung; } },
    { id: 'pets', label: 'Your pets', show: function (a) { return !!a.doPets; } },
    { id: 'exclude', label: 'People who receive nothing', show: function (a) { return !!a.doExclude; } },
    { id: 'signing', label: 'Signing' },
    { id: 'review', label: 'Review and sign' }
  ];
  /* the trust amendment's backups, young beneficiaries, pets and people who receive nothing: the same answers and
     wording as the codicil's (20 Nov 2026), in trust terms */
  function amendChangeVars(a, v) {
    v.backups = (a.backups || []).filter(function (b) { return clean(b.beneficiary) && clean(b.backup); }).map(function (b) { return { bk_ben: clean(b.beneficiary), bk_backup: clean(b.backup) }; });
    v.do_backups = !!a.doBackups && !a.doResidue && v.backups.length > 0;
    var age = parseInt(a.youngAge, 10);
    v.young_age_words = YOUNG_AGE_WORDS[age] ? YOUNG_AGE_WORDS[age] + ' (' + age + ')' : '';
    v.young_trustee = clean(a.youngTrustee);
    v.alt_young_trustee = clean(a.altYoungTrustee); v.has_alt_young_trustee = a.hasAltYoungTrustee === 'yes' && !!v.alt_young_trustee;
    v.do_young = !!a.doYoung && !!v.young_age_words && !!v.young_trustee;
    v.pet_caretaker = clean(a.petCaretaker);
    v.pet_description = clean(a.petDescription); v.has_pet_description = !!v.pet_description;
    v.pet_alt_caretaker = clean(a.petAltCaretaker); v.has_pet_alt = a.hasPetAlt === 'yes' && !!v.pet_alt_caretaker;
    v.pet_gift = money(a.petGift); v.has_pet_gift = a.petGiftYes === 'yes' && !!v.pet_gift;
    v.do_pets = !!a.doPets && !!v.pet_caretaker;
    v.excluded = (a.excluded || []).filter(function (x) { return clean(x.name); }).map(function (x) { return { ex_name: clean(x.name), ex_rel: clean(x.rel), ex_has_rel: !!clean(x.rel) }; });
    v.do_exclude = !!a.doExclude && v.excluded.length > 0;
  }
  var ORDINALS = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth', 'Eleventh', 'Twelfth'];
  /* "Made on Tovakin": the trust saved in this browser fills in what's still empty (name, dates, who made it). Tovakin's trust
     lets the Trustmaker(s) amend it by a signed writing delivered to the Trustee, and signing as Trustee is delivery. */
  function amendTovakinFacts() { var f = readTrustFacts(); return f && f.trustName ? f : null; }
  function amendFillFromTovakin(a) {
    var f = amendTovakinFacts(); if (!f) return;
    function fill(k, v) { if (v && (a[k] === '' || a[k] === undefined)) a[k] = v; }
    fill('trustName', f.trustName); fill('origTrustDate', f.origDate);
    fill('trustRestated', f.restated ? 'yes' : 'no'); if (f.restated) fill('restatementDate', f.restatementDate);
    fill('name1', f.name1); if (f.joint) fill('name2', f.name2);
  }
  /* the age and free-will boxes: one person's own (ageOk/freeOk), or for a joint trust both people's together (ageOkBoth/
     freeOkBoth, worded "We are both..."). Skipped only when About you already confirmed them for everyone signing. */
  function amendAboutOk(joint) { if (BLANK) return false; var p = readProfile(); return joint ? !!(p.ageOk && p.freeOk && p.ageOk2 && p.freeOk2) : !!(p.ageOk && p.freeOk); }
  function amendPrior(a) { return a.hasPrior === 'yes' ? (a.priorAmendments || []).filter(function (p) { return !!p.date; }) : []; }
  function amendShareTotal(a) { return (a.beneficiaries || []).reduce(function (t, b) { return t + (parseFloat(b.share) || 0); }, 0); }
  function buildVarsTrustAmend(a, states) {
    var v = {}, st = states.map[a.state] || null, joint = a.trustType === 'JOINT';
    v.state = st ? st.name : '';
    v.signing_state = v.state ? trustSlug(v.state) : '';
    v.county = clean(a.county).replace(/\s+county$/i, '');
    v.county_state = [v.county ? v.county + ' County' : '', v.state].filter(Boolean).join(', ');
    v.signing_date = a.signingDate ? longDate(a.signingDate) : '';
    v.is_joint = joint;
    v.name1 = clean(a.name1); v.name2 = clean(a.name2);
    v.name = v.name1;
    v.trustmakers = joint ? v.name1 + ' and ' + v.name2 : v.name1;
    v.tm_word = joint ? 'Trustmakers' : 'Trustmaker';
    v.are = joint ? 'are' : 'is';
    v.all_tm = joint ? 'both Trustmakers' : 'the Trustmaker';
    v.death_ref = joint ? 'the surviving Trustmaker' : 'the Trustmaker';
    v.tm_is_trustee = a.tmIsTrustee !== 'no';
    v.tm_title = v.tm_is_trustee ? 'Trustmaker and Trustee' : 'Trustmaker';
    v.current_trustee = clean(a.currentTrustee);
    v.trust_name = clean(a.trustName);
    v.orig_date = longDate(a.origTrustDate) || '____________________';
    v.is_restated = a.trustRestated === 'yes';
    v.restatement_date = longDate(a.restatementDate) || '____________________';
    var prior = amendPrior(a);
    v.has_prior = prior.length > 0;
    var pl = prior.map(function (p, i) { return 'the ' + (ORDINALS[i] || (i + 1) + 'th') + ' Amendment dated ' + longDate(p.date); });
    v.prior_list = pl.length < 3 ? pl.join(' and ') : pl.slice(0, -1).join('; ') + '; and ' + pl[pl.length - 1];
    v.ordinal = ORDINALS[prior.length] || (prior.length + 1) + 'th';
    v.ordinal_caps = v.ordinal.toUpperCase();
    v.do_trustee = !!a.doTrustee;
    v.new_trustee = clean(a.newTrustee);
    v.alt_trustee = clean(a.altTrustee); v.has_alt_trustee = a.hasAltTrustee === 'yes' && !!v.alt_trustee;
    v.keep_prior_trustees = a.keepPrior === 'yes';
    v.do_residue = !!a.doResidue;
    v.beneficiaries = (a.beneficiaries || []).filter(function (b) { return clean(b.name); }).map(function (b) { return { ben_name: clean(b.name), ben_share: fmtShare(parseFloat(b.share) || 0), ben_backup: clean(b.backup), ben_has_backup: !!clean(b.backup) }; });
    v.any_ben_backup = v.beneficiaries.some(function (b) { return b.ben_has_backup; });
    v.lapse = a.lapse || 'OTHERS';
    amendChangeVars(a, v);
    v.pet_owner = joint ? 'either Trustmaker' : 'the Trustmaker';
    v.tm_request = joint ? 'The Trustmakers request, but do not require,' : 'The Trustmaker requests, but does not require,';
    function gifts(list) { return (list || []).filter(function (g) { return clean(g.item) && clean(g.recipient); }).map(function (g) { var it = clean(g.item); return { gift_item: it.charAt(0).toUpperCase() + it.slice(1), gift_recipient: clean(g.recipient) }; }); }
    v.add_gifts = gifts(a.addGifts); v.do_add_gifts = !!a.doAddGifts && v.add_gifts.length > 0;
    v.remove_gifts = gifts(a.removeGifts); v.do_remove_gifts = !!a.doRemoveGifts && v.remove_gifts.length > 0;
    v.has_witness = !!TRUST_WITNESS_STATES[v.state];
    return v;
  }
  function amendCheck(k, label) { return '<label class="check"><input type="checkbox" data-k="' + k + '" data-rerender' + (answers[k] ? ' checked' : '') + '><span>' + label + '</span></label>'; }
  function giftRows(list, ph) {
    return '<div class="rowset">' + answers[list].map(function (g, i) {
      return '<div class="rowitem stack"><input class="input" data-list="' + list + '" data-i="' + i + '" data-f="item" value="' + val(g.item) + '" placeholder="' + esc(ph) + '" aria-label="Gift ' + (i + 1) + '">' +
        '<input class="input" data-list="' + list + '" data-i="' + i + '" data-f="recipient" value="' + val(g.recipient) + '" placeholder="To whom (full name)" aria-label="Gift ' + (i + 1) + ' recipient">' +
        rm(list, i, 'gift ' + (i + 1), answers[list].length > 1) + '</div>';
    }).join('') + '</div>';
  }
  var RENDER_TRUSTAMEND = {
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('First, where do you live?', 'You’ll sign the amendment in your state, in front of a notary' + (TRUST_WITNESS_STATES[answers.state] ? ' and two witnesses.' : '.')) +
        field('State', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        field('Was this trust made on Tovakin?', pills('origin', [['TOVAKIN', 'Yes, made on Tovakin'], ['OTHER', 'No, made elsewhere']], true)) +
        (answers.origin === 'TOVAKIN' ? (amendTovakinFacts() ? '<p class="hint">We found <strong>' + esc(amendTovakinFacts().trustName) + '</strong> in this browser. Its details fill in on the next screen.</p>' : '<p class="hint">Your trust isn’t saved in this browser, so you’ll type its details on the next screen, exactly as they appear in your signed trust.</p>') : '') +
        field('Is this a trust for one person, or a joint trust for a couple?', pills('trustType', [['SINGLE', 'One person'], ['JOINT', 'A joint trust']], true)) +
        (answers.trustType === 'JOINT' ? field('Are both of you living?', pills('bothLiving', [['yes', 'Yes'], ['no', 'No']], true)) : '') +
        (answers.trustType === 'JOINT' && answers.bothLiving === 'no' ? '<p class="hint">After one trustmaker dies, part of a joint trust usually can’t be changed any more, and the rest can be changed only by the survivor as the trust allows. This amendment is for a joint trust while both trustmakers are living. If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.</p>' : '') +
        '<div class="checks">' +
        (answers.trustType === 'JOINT' ?
          (amendAboutOk(true) ? '' : '<label class="check"><input type="checkbox" data-k="ageOkBoth"' + (answers.ageOkBoth ? ' checked' : '') + '><span>We are both 18 or older.</span></label>' +
          '<label class="check"><input type="checkbox" data-k="freeOkBoth"' + (answers.freeOkBoth ? ' checked' : '') + '><span>We are making this amendment of our own free will.</span></label>') :
          (amendAboutOk(false) ? '' : '<label class="check"><input type="checkbox" data-k="ageOk"' + (answers.ageOk ? ' checked' : '') + '><span>I am 18 or older.</span></label>' +
          '<label class="check"><input type="checkbox" data-k="freeOk"' + (answers.freeOk ? ' checked' : '') + '><span>I am making this amendment of my own free will.</span></label>')) +
        (answers.origin === 'OTHER' ? '<label class="check"><input type="checkbox" data-k="amendOk"' + (answers.amendOk ? ' checked' : '') + '><span>' + (answers.trustType === 'JOINT' ? 'Our trust is revocable, and its terms let us' : 'My trust is revocable, and its terms let me') + ' change it by a signed writing.</span></label>' : '') +
        '</div>';
    },
    trust: function () {
      var joint = answers.trustType === 'JOINT';
      var prior = '<div class="rowset">' + answers.priorAmendments.map(function (p, i) {
        return '<div class="rowitem"><input class="input" type="date" data-list="priorAmendments" data-i="' + i + '" data-f="date" value="' + val(p.date) + '" aria-label="Amendment ' + (i + 1) + ' date">' + rm('priorAmendments', i, 'amendment ' + (i + 1), answers.priorAmendments.length > 1) + '</div>';
      }).join('') + '</div>';
      var tv = answers.origin === 'TOVAKIN';
      return stepHead('Your trust', tv && amendTovakinFacts() ? 'Filled in from the trust you made on Tovakin. Check them against your signed trust, including the date you wrote in when you signed.' : 'Type these exactly as they appear in your signed trust.') +
        field(joint ? 'First trustmaker’s full legal name' : 'Your full legal name', '<input class="input" type="text" data-k="name1" value="' + val(answers.name1) + '" autocomplete="off">') +
        (joint ? field('Second trustmaker’s full legal name', '<input class="input" type="text" data-k="name2" value="' + val(answers.name2) + '" autocomplete="off">') : '') +
        field('County where you live', countySelect('county')) +
        field('Name of your trust', text('trustName', 'For example, The Maria Elena Alvarez Living Trust'), 'Include “The” if your trust’s name starts with it.') +
        field('Date the trust was first signed', '<input class="input" type="date" data-k="origTrustDate" value="' + val(answers.origTrustDate) + '">') +
        field('Has the trust been restated?', pills('trustRestated', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.trustRestated === 'yes' ? field('Date of the restatement', '<input class="input" type="date" data-k="restatementDate" value="' + val(answers.restatementDate) + '">') : '') +
        field('Has it been amended before' + (answers.trustRestated === 'yes' ? ' since the restatement' : '') + '?', pills('hasPrior', [['yes', 'Yes'], ['no', 'No']], true), 'This sets the amendment’s number, such as “Second Amendment.”') +
        (answers.hasPrior === 'yes' ? field('Dates of the earlier amendments, oldest first', prior + addBtn('priorAmendments', '+ Add another date')) : '') +
        field(joint ? 'Are you both currently the trustees of your trust?' : 'Are you currently the trustee of your trust?', pills('tmIsTrustee', [['yes', 'Yes'], ['no', 'No']], true), tv ? 'A Tovakin trust names ' + (joint ? 'you both' : 'you') + ' as the first trustee' + (joint ? 's' : '') + '. Answer No only if someone else has taken over.' : '') +
        (answers.tmIsTrustee === 'no' ? field('Current trustee’s full name', text('currentTrustee', 'Full name'), 'The trustee signs an acknowledgment that they received the amendment.') : '');
    },
    changes: function () {
      return stepHead('What do you want to change?', 'Choose one or more. Anything you don’t change stays as your trust says.') +
        '<div class="checks">' +
        amendCheck('doTrustee', 'Who serves as successor trustee') +
        amendCheck('doResidue', 'Who receives what’s left, and in what shares') +
        amendCheck('doAddGifts', 'Add a gift of a specific item or amount') +
        amendCheck('doRemoveGifts', 'Cancel a specific gift in the trust') +
        (answers.doResidue ? '' : amendCheck('doBackups', 'Name backups for the beneficiaries in the trust')) +
        amendCheck('doYoung', 'The age young beneficiaries receive their share, and who manages it until then') +
        amendCheck('doPets', 'Who takes the pets') +
        amendCheck('doExclude', 'State that a person receives nothing') +
        '</div>';
    },
    trustee: function () {
      return stepHead('Successor trustee', 'The successor trustee takes over when ' + (answers.trustType === 'JOINT' ? 'neither of you can serve' : 'you can no longer serve') + ', as your trust provides.') +
        (answers.origin === 'TOVAKIN' && trustPeople() && clean(answers.trustName) === (amendTovakinFacts() || {}).trustName ? '<p class="hint">Your Tovakin trust now names: ' + esc(trustPeopleText(trustPeople())) + '.</p>' : '') +
        field('New successor trustee’s full name', text('newTrustee', 'Full name')) +
        field('Name a backup?', pills('hasAltTrustee', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasAltTrustee === 'yes' ? field('Backup’s full name', text('altTrustee', 'Full name')) : '') +
        field('The successor trustees named in your trust now:', pills('keepPrior', [['yes', 'Keep them as later backups'], ['no', 'Remove them']], true));
    },
    residue: function () {
      var rows = '<div class="rowset">' + answers.beneficiaries.map(function (b, i) {
        return '<div class="rowitem"><input class="input" data-list="beneficiaries" data-i="' + i + '" data-f="name" value="' + val(b.name) + '" placeholder="Full name, or a charity" aria-label="Beneficiary ' + (i + 1) + '">' +
          '<input class="input" style="max-width:110px" data-list="beneficiaries" data-i="' + i + '" data-f="share" value="' + val(b.share) + '" placeholder="%" inputmode="decimal" aria-label="Beneficiary ' + (i + 1) + ' share in percent">' +
          '<input class="input" data-list="beneficiaries" data-i="' + i + '" data-f="backup" value="' + val(b.backup) + '" placeholder="Backup (optional)" aria-label="Beneficiary ' + (i + 1) + ' backup">' +
          rm('beneficiaries', i, 'beneficiary ' + (i + 1), answers.beneficiaries.length > 1) + '</div>';
      }).join('') + '</div>';
      var tot = amendShareTotal(answers);
      return stepHead('Who receives what’s left?', 'This replaces your trust’s list of who receives the remaining trust property after ' + (answers.trustType === 'JOINT' ? 'both of you have died' : 'your death') + '. Any part of your trust that holds a share for a young or disabled beneficiary still applies.') +
        field('Beneficiaries and shares (percent)', rows + addBtn('beneficiaries', '+ Add another'), 'Shares must add up to 100. Now: ' + fmtShare(tot) + '.') +
        field('If a beneficiary dies before ' + (answers.trustType === 'JOINT' ? 'the surviving trustmaker' : 'you') + ', their share goes', pills('lapse', [['DESCENDANTS', 'To their children and other descendants'], ['OTHERS', 'To the other beneficiaries']], true));
    },
    gifts: function () {
      return stepHead('Specific gifts', '') +
        (answers.doAddGifts ? field('Gifts to add', giftRows('addGifts', 'What, for example my grandmother’s ring, or $5,000') + addBtn('addGifts', '+ Add another gift')) : '') +
        (answers.doRemoveGifts ? field('Gifts in your trust to cancel', giftRows('removeGifts', 'The gift as your trust describes it') + addBtn('removeGifts', '+ Add another'), 'A cancelled gift becomes part of what’s left.') : '');
    },
    backups: function () { return amendTrustWording(RENDER_CODICIL.backups()); },
    young: function () { return RENDER_CODICIL.young(); },
    pets: function () { return amendTrustWording(RENDER_CODICIL.pets()); },
    exclude: function () { return amendTrustWording(RENDER_CODICIL.exclude()); },
    signing: function () {
      return stepHead('Signing', 'You sign in front of a notary' + (TRUST_WITNESS_STATES[answers.state] ? ' and two witnesses' : '') + '.') + signDateField();
    },
    review: function () {
      var v = buildVarsTrustAmend(answers, states);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      var ch = [v.do_trustee ? 'Successor trustee' : '', v.do_residue ? 'Who receives what’s left' : '', v.do_add_gifts ? 'Gifts added' : '', v.do_remove_gifts ? 'Gifts cancelled' : '', v.do_backups ? 'Backup beneficiaries' : '', v.do_young ? 'Young beneficiaries' : '', v.do_pets ? 'Pets' : '', v.do_exclude ? 'People who receive nothing' : ''].filter(Boolean).join(', ');
      return stepHead('Your amendment is ready to review', 'Read every word, then follow your signing steps.') +
        '<div class="sum">' +
        row('Amendment', esc(v.ordinal + ' Amendment to ' + v.trust_name), 'trust') +
        row('Trustmaker' + (v.is_joint ? 's' : ''), esc(v.trustmakers), 'trust') +
        row('Changes', esc(ch), 'changes') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  /* the codicil's screens say "your will"; on the trust amendment they say "your trust" */
  function amendTrustWording(h) { return h.replace(/Your codicil/g, 'Your amendment').replace(/your will/g, 'your trust').replace(/a will can/g, 'a trust can').replace(/dies before you/g, 'dies first'); }
  function validateTrustAmend(id) {
    var a = answers, e = [], st = states.map[a.state];
    if (id === 'start') {
      if (!st) e.push('Choose your state.');
      else if (!st.supported) e.push(st.note || 'We can’t offer this in that state yet.');
      if (!a.origin) e.push('Answer whether this trust was made on Tovakin.');
      if (!a.trustType) e.push('Choose whether this is a trust for one person or a joint trust.');
      if (a.trustType === 'JOINT' && !a.bothLiving) e.push('Answer whether both of you are living.');
      if (a.trustType === 'JOINT' && a.bothLiving === 'no') e.push('This amendment is for a joint trust while both trustmakers are living.');
      if (a.trustType === 'JOINT' && !amendAboutOk(true)) {
        if (!a.ageOkBoth) e.push('Confirm that you are both 18 or older.');
        if (!a.freeOkBoth) e.push('Confirm that you are both making this amendment of your own free will.');
      } else if (a.trustType !== 'JOINT' && !amendAboutOk(false)) {
        if (!a.ageOk) e.push('Confirm that you are 18 or older.');
        if (!a.freeOk) e.push('Confirm that you are making this amendment of your own free will.');
      }
      if (a.origin === 'OTHER' && !a.amendOk) e.push('Confirm that your trust is revocable and can be changed by a signed writing. If it can’t, this amendment isn’t the right document.');
      if (!e.length && a.origin === 'TOVAKIN') { a.amendOk = true; amendFillFromTovakin(a); }
    } else if (id === 'trust') {
      if (clean(a.name1).length < 2) e.push(a.trustType === 'JOINT' ? 'Enter the first trustmaker’s name.' : 'Enter your full legal name.');
      if (a.trustType === 'JOINT' && clean(a.name2).length < 2) e.push('Enter the second trustmaker’s name.');
      if (!clean(a.county)) e.push('Choose the county where you live.');
      if (!clean(a.trustName)) e.push('Enter the name of your trust.');
      if (!a.origTrustDate) e.push('Enter the date the trust was first signed.');
      if (!a.trustRestated) e.push('Answer whether the trust has been restated.');
      if (a.trustRestated === 'yes' && !a.restatementDate) e.push('Enter the date of the restatement.');
      if (!a.hasPrior) e.push('Answer whether the trust has been amended before.');
      if (a.hasPrior === 'yes' && !amendPrior(a).length) e.push('Enter the date of each earlier amendment, or answer No.');
      if (!a.tmIsTrustee) e.push('Answer whether you are currently the trustee.');
      if (a.tmIsTrustee === 'no' && !clean(a.currentTrustee)) e.push('Enter the current trustee’s name.');
    } else if (id === 'changes') {
      if (!(a.doTrustee || a.doResidue || a.doAddGifts || a.doRemoveGifts || (a.doBackups && !a.doResidue) || a.doYoung || a.doPets || a.doExclude)) e.push('Choose at least one change.');
    } else if (id === 'trustee') {
      if (!clean(a.newTrustee)) e.push('Enter the new successor trustee’s name.');
      if (!a.hasAltTrustee) e.push('Answer whether to name a backup.');
      if (a.hasAltTrustee === 'yes' && !clean(a.altTrustee)) e.push('Enter the backup’s name, or answer No.');
      if (!a.keepPrior) e.push('Choose whether to keep or remove the successor trustees named in your trust now.');
    } else if (id === 'residue') {
      var named = (a.beneficiaries || []).filter(function (b) { return clean(b.name); });
      if (!named.length) e.push('Enter at least one beneficiary.');
      if (named.some(function (b) { return !(parseFloat(b.share) > 0); })) e.push('Enter a share for each beneficiary.');
      if (Math.abs(amendShareTotal(a) - 100) > 0.01) e.push('The shares must add up to 100. They now add up to ' + fmtShare(amendShareTotal(a)) + '.');
      if (!a.lapse) e.push('Choose what happens to the share of a beneficiary who dies first.');
    } else if (id === 'gifts') {
      var full = function (g) { return clean(g.item) && clean(g.recipient); };
      if (a.doAddGifts && !(a.addGifts || []).some(full)) e.push('Enter at least one gift to add, with who receives it.');
      if (a.doRemoveGifts && !(a.removeGifts || []).some(full)) e.push('Enter at least one gift to cancel, with who it was to.');
    } else if (['backups', 'young', 'pets', 'exclude'].indexOf(id) > -1) {
      return validateCodicil(id);
    }
    return e;
  }

  /* ---------- CODICIL TO A WILL (20 Nov 2026) ---------- */
  /* codicil.html, will/codicil-template.js. Changes a signed will (made on Tovakin or elsewhere) with fixed kinds of
     change only. Signed like a will: its signing pages are the will's state pages (will/state-text.js), with the
     Testator's own execution paragraph reworded for a codicil by codicilTailText(); the statutory attestation and
     self-proving wording is left as it is. $49 per person. */
  var EMPTY_CODICIL = {
    state: '', county: '', signingDate: '', ageOk: false, freeOk: false, willOk: false,
    origin: '', willType: '', name: '', willDate: '',
    hasPrior: '', priorCodicils: [{ date: '' }],
    doExecutor: false, doGuardian: false, doAddGifts: false, doRemoveGifts: false, doResidue: false,
    newExecutor: '', hasAltExecutor: '', altExecutor: '', keepPrior: '',
    newGuardian: '', hasAltGuardian: '', altGuardian: '',
    beneficiaries: [{ name: '', share: '', backup: '' }], lapse: '',
    addGifts: [{ item: '', recipient: '' }], removeGifts: [{ item: '', recipient: '' }],
    doBackups: false, backups: [{ beneficiary: '', backup: '' }],
    doYoung: false, youngAge: '', youngTrustee: '', hasAltYoungTrustee: '', altYoungTrustee: '',
    doPets: false, petDescription: '', petCaretaker: '', hasPetAlt: '', petAltCaretaker: '', petGiftYes: '', petGift: '',
    doExclude: false, excluded: [{ name: '', rel: '' }]
  };
  var ROWS_CODICIL = { priorCodicils: { date: '' }, beneficiaries: { name: '', share: '', backup: '' }, addGifts: { item: '', recipient: '' }, removeGifts: { item: '', recipient: '' },
    backups: { beneficiary: '', backup: '' }, excluded: { name: '', rel: '' } };
  var YOUNG_AGE_WORDS = { 18: 'eighteen', 19: 'nineteen', 20: 'twenty', 21: 'twenty-one', 22: 'twenty-two', 23: 'twenty-three', 24: 'twenty-four', 25: 'twenty-five', 26: 'twenty-six', 27: 'twenty-seven', 28: 'twenty-eight', 29: 'twenty-nine', 30: 'thirty', 31: 'thirty-one', 32: 'thirty-two', 33: 'thirty-three', 34: 'thirty-four', 35: 'thirty-five' };
  function codicilBackupsOk(a) { return a.willType !== 'POUROVER' && !a.doResidue; }
  var STEPS_CODICIL = [
    { id: 'start', label: 'Where you live' },
    { id: 'will', label: 'Your will' },
    { id: 'changes', label: 'What you’re changing' },
    { id: 'executor', label: 'Personal representative', show: function (a) { return !!a.doExecutor; } },
    { id: 'guardian', label: 'Guardian', show: function (a) { return !!a.doGuardian; } },
    { id: 'residue', label: 'Who receives what’s left', show: function (a) { return !!a.doResidue && a.willType !== 'POUROVER'; } },
    { id: 'gifts', label: 'Specific gifts', show: function (a) { return !!(a.doAddGifts || a.doRemoveGifts); } },
    { id: 'backups', label: 'Backup beneficiaries', show: function (a) { return !!a.doBackups && codicilBackupsOk(a); } },
    { id: 'young', label: 'Young beneficiaries', show: function (a) { return !!a.doYoung; } },
    { id: 'pets', label: 'Your pets', show: function (a) { return !!a.doPets; } },
    { id: 'exclude', label: 'People who receive nothing', show: function (a) { return !!a.doExclude; } },
    { id: 'signing', label: 'Signing' },
    { id: 'review', label: 'Review and sign' }
  ];
  /* the will's state signing pages, with the Testator's own execution paragraph reworded for a codicil */
  var CODICIL_STATE_TEXT = null;
  function codicilTailText() {
    if (!CODICIL_STATE_TEXT) CODICIL_STATE_TEXT = parseStateText(String(window.WILL_STATE_TEXT || '')
      .replace(/I execute this Will on /g, 'I execute this Codicil on ')
      .replace(/I declare that I have read this Will, /g, 'I declare that I have read this Codicil, ')
      .replace(/freely and voluntarily as my Last Will and Testament\./g, 'freely and voluntarily as a Codicil to my Last Will and Testament.'));
    return CODICIL_STATE_TEXT;
  }
  /* "Made on Tovakin": the will or pour-over will saved in this browser fills in the name, county and signing date */
  function codicilTovakinWill(type) {
    var keys = type === 'POUROVER' ? ['grapevine.pourover.v1'] : type === 'REGULAR' ? ['grapevine.will.v2'] : ['grapevine.will.v2', 'grapevine.pourover.v1'];
    for (var i = 0; i < keys.length; i++) {
      try { var s = JSON.parse(localStorage.getItem(keys[i]) || 'null'); if (s && s.answers && clean(s.answers.name)) return { type: keys[i] === 'grapevine.pourover.v1' ? 'POUROVER' : 'REGULAR', a: s.answers }; } catch (e) { /* ignore */ }
    }
    return null;
  }
  function codicilFillFromTovakin(a) {
    var w = codicilTovakinWill(a.willType); if (!w) return;
    function fill(k, v) { if (v && (a[k] === '' || a[k] === undefined)) a[k] = v; }
    fill('willType', w.type); fill('name', clean(w.a.name)); fill('county', w.a.county); fill('willDate', w.a.signingDate);
  }
  function codicilPrior(a) { return a.hasPrior === 'yes' ? (a.priorCodicils || []).filter(function (p) { return !!p.date; }) : []; }
  function buildVarsCodicil(a, states) {
    var v = {}, st = states.map[a.state] || null;
    v.state = st ? st.name : '';
    v.name = clean(a.name); v.name_caps = v.name.toUpperCase();
    v.county = clean(a.county).replace(/\s+county$/i, '');
    v.county_state = [v.county ? v.county + ' County' : '', v.state].filter(Boolean).join(', ');
    v.will_title = 'Last Will and Testament'; v.will_title_caps = 'LAST WILL AND TESTAMENT';
    v.will_date = longDate(a.willDate) || '____________________';
    var prior = codicilPrior(a);
    var pl = prior.map(function (p, i) { return 'my ' + (ORDINALS[i] || (i + 1) + 'th') + ' Codicil dated ' + longDate(p.date); });
    v.has_prior = pl.length > 0;
    v.prior_list = pl.length < 3 ? pl.join(' and ') : pl.slice(0, -1).join('; ') + '; and ' + pl[pl.length - 1];
    v.ordinal = ORDINALS[prior.length] || (prior.length + 1) + 'th'; v.ordinal_caps = v.ordinal.toUpperCase();
    v.do_executor = !!a.doExecutor;
    v.new_executor = clean(a.newExecutor);
    v.alt_executor = clean(a.altExecutor); v.has_alt_executor = a.hasAltExecutor === 'yes' && !!v.alt_executor;
    v.keep_prior_executors = a.keepPrior === 'yes';
    v.do_guardian = !!a.doGuardian;
    v.new_guardian = clean(a.newGuardian);
    v.alt_guardian = clean(a.altGuardian); v.has_alt_guardian = a.hasAltGuardian === 'yes' && !!v.alt_guardian;
    v.do_residue = !!a.doResidue && a.willType !== 'POUROVER';
    v.beneficiaries = (a.beneficiaries || []).filter(function (b) { return clean(b.name); }).map(function (b) { return { ben_name: clean(b.name), ben_share: fmtShare(parseFloat(b.share) || 0), ben_backup: clean(b.backup), ben_has_backup: !!clean(b.backup) }; });
    v.any_ben_backup = v.beneficiaries.some(function (b) { return b.ben_has_backup; });
    v.lapse = a.lapse || 'OTHERS';
    function gifts(list) { return (list || []).filter(function (g) { return clean(g.item) && clean(g.recipient); }).map(function (g) { var it = clean(g.item); return { gift_item: it.charAt(0).toUpperCase() + it.slice(1), gift_recipient: clean(g.recipient) }; }); }
    v.add_gifts = gifts(a.addGifts); v.do_add_gifts = !!a.doAddGifts && v.add_gifts.length > 0;
    v.remove_gifts = gifts(a.removeGifts); v.do_remove_gifts = !!a.doRemoveGifts && v.remove_gifts.length > 0;
    v.backups = (a.backups || []).filter(function (b) { return clean(b.beneficiary) && clean(b.backup); }).map(function (b) { return { bk_ben: clean(b.beneficiary), bk_backup: clean(b.backup) }; });
    v.do_backups = !!a.doBackups && codicilBackupsOk(a) && v.backups.length > 0;
    var age = parseInt(a.youngAge, 10);
    v.young_age_words = YOUNG_AGE_WORDS[age] ? YOUNG_AGE_WORDS[age] + ' (' + age + ')' : '';
    v.young_trustee = clean(a.youngTrustee);
    v.alt_young_trustee = clean(a.altYoungTrustee); v.has_alt_young_trustee = a.hasAltYoungTrustee === 'yes' && !!v.alt_young_trustee;
    v.do_young = !!a.doYoung && !!v.young_age_words && !!v.young_trustee;
    v.pet_caretaker = clean(a.petCaretaker);
    v.pet_description = clean(a.petDescription); v.has_pet_description = !!v.pet_description;
    v.pet_alt_caretaker = clean(a.petAltCaretaker); v.has_pet_alt = a.hasPetAlt === 'yes' && !!v.pet_alt_caretaker;
    v.pet_gift = money(a.petGift); v.has_pet_gift = a.petGiftYes === 'yes' && !!v.pet_gift;
    v.do_pets = !!a.doPets && !!v.pet_caretaker;
    v.excluded = (a.excluded || []).filter(function (x) { return clean(x.name); }).map(function (x) { return { ex_name: clean(x.name), ex_rel: clean(x.rel), ex_has_rel: !!clean(x.rel) }; });
    v.do_exclude = !!a.doExclude && v.excluded.length > 0;
    var w = st ? st.witnesses : 2;
    v.witness_count = numWord(w); v.two_witnesses = w === 2;
    v.self_proving = st ? st.selfProving : false;
    v.state_note = st ? st.note : '';
    var sx = codicilTailText()[a.state] || null;
    v.__tail = sx ? (sx.tailWill || sx.tail) : [];
    return v;
  }
  var RENDER_CODICIL = {
    start: function () {
      var opts = '<option value="">Choose your state</option>' + states.list.map(function (s) {
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
      }).join('');
      var st = states.map[answers.state], w = st ? numWord(st.witnesses) : '';
      var tw = answers.origin === 'TOVAKIN' ? codicilTovakinWill('') : null;
      return stepHead('First, where do you live?', 'A codicil is signed the same way as a will.' + (st ? ' In ' + esc(answers.state) + ', that means ' + w + ' witnesses' + (st.selfProving ? ' and a notary.' : '.') : '')) +
        field('State', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        field('Was the will you’re changing made on Tovakin?', pills('origin', [['TOVAKIN', 'Yes, made on Tovakin'], ['OTHER', 'No, made elsewhere']], true)) +
        (answers.origin === 'TOVAKIN' ? (tw ? '<p class="hint">We found the will for <strong>' + esc(clean(tw.a.name)) + '</strong> in this browser. Its details fill in on the next screen.</p>' : '<p class="hint">Your will isn’t saved in this browser, so you’ll type its details on the next screen, exactly as they appear in your signed will.</p>') : '') +
        field('Does your will leave what’s left to a living trust?', pills('willType', [['REGULAR', 'No, a regular will'], ['POUROVER', 'Yes, a pour-over will']], true), 'A pour-over will sends what’s left to your trust. To change who receives that, amend your trust instead.') +
        '<div class="checks">' +
        (ABOUT_OK ? '' : '<label class="check"><input type="checkbox" data-k="ageOk"' + (answers.ageOk ? ' checked' : '') + '><span>I am 18 or older.</span></label>' +
        '<label class="check"><input type="checkbox" data-k="freeOk"' + (answers.freeOk ? ' checked' : '') + '><span>I am making this codicil of my own free will.</span></label>') +
        '<label class="check"><input type="checkbox" data-k="willOk"' + (answers.willOk ? ' checked' : '') + '><span>My will is signed, and I haven’t revoked it.</span></label>' +
        '</div>';
    },
    will: function () {
      var prior = '<div class="rowset">' + answers.priorCodicils.map(function (p, i) {
        return '<div class="rowitem"><input class="input" type="date" data-list="priorCodicils" data-i="' + i + '" data-f="date" value="' + val(p.date) + '" aria-label="Codicil ' + (i + 1) + ' date">' + rm('priorCodicils', i, 'codicil ' + (i + 1), answers.priorCodicils.length > 1) + '</div>';
      }).join('') + '</div>';
      var tv = answers.origin === 'TOVAKIN' && codicilTovakinWill(answers.willType);
      return stepHead('Your will', tv ? 'Filled in from the will you made on Tovakin. Check them against your signed will, including the date you wrote in when you signed.' : 'Type these exactly as they appear in your signed will.') +
        field('Your full legal name', text('name', 'As it appears in your will', { auto: 'off' })) +
        field('County where you live', countySelect('county')) +
        field('Date you signed your will', '<input class="input" type="date" data-k="willDate" value="' + val(answers.willDate) + '">') +
        field('Have you signed a codicil to this will before?', pills('hasPrior', [['yes', 'Yes'], ['no', 'No']], true), 'This sets the codicil’s number, such as “Second Codicil.”') +
        (answers.hasPrior === 'yes' ? field('Dates of the earlier codicils, oldest first', prior + addBtn('priorCodicils', '+ Add another date')) : '');
    },
    changes: function () {
      return stepHead('What do you want to change?', 'Choose one or more. Anything you don’t change stays as your will says.') +
        '<div class="checks">' +
        amendCheck('doExecutor', 'Who serves as personal representative (executor)') +
        amendCheck('doGuardian', 'Who would raise my minor children (guardian)') +
        amendCheck('doAddGifts', 'Add a gift of a specific item or amount') +
        amendCheck('doRemoveGifts', 'Cancel a specific gift in my will') +
        (answers.willType === 'POUROVER' ? '' : amendCheck('doResidue', 'Who receives what’s left, and in what shares')) +
        (codicilBackupsOk(answers) ? amendCheck('doBackups', 'Name backups for the beneficiaries in my will') : '') +
        amendCheck('doYoung', 'The age young beneficiaries receive their share, and who manages it until then') +
        amendCheck('doPets', 'Who takes my pets') +
        amendCheck('doExclude', 'State that a person receives nothing') +
        '</div>' +
        (answers.willType === 'POUROVER' ? '<p class="hint">Your pour-over will leaves what’s left to your trust. To change who receives it, <a href="trust-amendment.html">amend your trust</a>.</p>' : '');
    },
    executor: function () {
      return stepHead('Personal representative', 'The personal representative (called the executor in some states) carries out your will.') +
        field('New personal representative’s full name', text('newExecutor', 'Full name')) +
        field('Name a backup?', pills('hasAltExecutor', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasAltExecutor === 'yes' ? field('Backup’s full name', text('altExecutor', 'Full name')) : '') +
        field('The personal representatives named in your will now:', pills('keepPrior', [['yes', 'Keep them as later backups'], ['no', 'Remove them']], true));
    },
    guardian: function () {
      return stepHead('Guardian of your minor children', 'This replaces the guardian named in your will.') +
        field('New guardian’s full name', text('newGuardian', 'Full name')) +
        field('Name a backup?', pills('hasAltGuardian', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasAltGuardian === 'yes' ? field('Backup’s full name', text('altGuardian', 'Full name')) : '');
    },
    residue: function () {
      var rows = '<div class="rowset">' + answers.beneficiaries.map(function (b, i) {
        return '<div class="rowitem"><input class="input" data-list="beneficiaries" data-i="' + i + '" data-f="name" value="' + val(b.name) + '" placeholder="Full name, or a charity" aria-label="Beneficiary ' + (i + 1) + '">' +
          '<input class="input" style="max-width:110px" data-list="beneficiaries" data-i="' + i + '" data-f="share" value="' + val(b.share) + '" placeholder="%" inputmode="decimal" aria-label="Beneficiary ' + (i + 1) + ' share in percent">' +
          '<input class="input" data-list="beneficiaries" data-i="' + i + '" data-f="backup" value="' + val(b.backup) + '" placeholder="Backup (optional)" aria-label="Beneficiary ' + (i + 1) + ' backup">' +
          rm('beneficiaries', i, 'beneficiary ' + (i + 1), answers.beneficiaries.length > 1) + '</div>';
      }).join('') + '</div>';
      return stepHead('Who receives what’s left?', 'This replaces your will’s list of who receives everything not given away by a specific gift. Any part of your will that holds a share for a young or disabled beneficiary still applies.') +
        field('Beneficiaries and shares (percent)', rows + addBtn('beneficiaries', '+ Add another'), 'Shares must add up to 100. Now: ' + fmtShare(amendShareTotal(answers)) + '.') +
        field('If a beneficiary dies before you' + ((answers.beneficiaries || []).some(function (b) { return clean(b.backup); }) ? ' and no backup is named or living' : '') + ', their share goes', pills('lapse', [['DESCENDANTS', 'To their children and other descendants'], ['OTHERS', 'To the other beneficiaries']], true));
    },
    backups: function () {
      var rows = '<div class="rowset">' + answers.backups.map(function (b, i) {
        return '<div class="rowitem stack"><input class="input" data-list="backups" data-i="' + i + '" data-f="beneficiary" value="' + val(b.beneficiary) + '" placeholder="Beneficiary named in your will" aria-label="Beneficiary ' + (i + 1) + '">' +
          '<input class="input" data-list="backups" data-i="' + i + '" data-f="backup" value="' + val(b.backup) + '" placeholder="Their backup (full name)" aria-label="Backup ' + (i + 1) + '">' +
          rm('backups', i, 'backup ' + (i + 1), answers.backups.length > 1) + '</div>';
      }).join('') + '</div>';
      return stepHead('Backup beneficiaries', 'For a beneficiary who receives part of what’s left under your will: who receives that share if the beneficiary dies before you.') +
        field('Beneficiaries and their backups', rows + addBtn('backups', '+ Add another'));
    },
    young: function () {
      var opts = '<option value="">Choose an age</option>' + Object.keys(YOUNG_AGE_WORDS).map(function (n) { return '<option value="' + n + '"' + (String(answers.youngAge) === n ? ' selected' : '') + '>' + n + '</option>'; }).join('');
      return stepHead('Young beneficiaries', 'A beneficiary under this age doesn’t receive their share directly. The trustee you name holds it for them, can pay for their health, education and support, and gives them the rest at this age.') +
        field('Age they receive their share', '<select class="input" data-k="youngAge">' + opts + '</select>') +
        field('Who manages it until then (trustee)', text('youngTrustee', 'Full name')) +
        field('Name a backup?', pills('hasAltYoungTrustee', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasAltYoungTrustee === 'yes' ? field('Backup’s full name', text('altYoungTrustee', 'Full name')) : '');
    },
    pets: function () {
      return stepHead('Your pets', 'This replaces what your will says about your pets.') +
        field('Your pets <em>(optional)</em>', text('petDescription', 'For example, a dog named Max and a cat named Luna'), 'Leave blank to cover any pets you have at the time.') +
        field('Who should take your pets?', text('petCaretaker', 'Full name')) +
        field('Name a backup?', pills('hasPetAlt', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.hasPetAlt === 'yes' ? field('Backup’s full name', text('petAltCaretaker', 'Full name')) : '') +
        field('Leave the caretaker some money for the pets’ care?', pills('petGiftYes', [['yes', 'Yes'], ['no', 'No']], true)) +
        (answers.petGiftYes === 'yes' ? field('How much?', '<span class="money"><b>$</b><input class="input" data-k="petGift" value="' + val(answers.petGift) + '" placeholder="5,000" inputmode="decimal" autocomplete="off" aria-label="Amount in dollars"></span>', 'It goes to whoever takes your pets, with a request that it be used for their care. To set money aside that must be used for them, see the <a href="petrust.html">pet trust</a>.') : '');
    },
    exclude: function () {
      var rows = '<div class="rowset">' + answers.excluded.map(function (x, i) {
        return '<div class="rowitem"><input class="input" data-list="excluded" data-i="' + i + '" data-f="name" value="' + val(x.name) + '" placeholder="Full name" aria-label="Person ' + (i + 1) + '">' +
          '<input class="input" data-list="excluded" data-i="' + i + '" data-f="rel" value="' + val(x.rel) + '" placeholder="Relationship (optional)" aria-label="Person ' + (i + 1) + ' relationship">' +
          rm('excluded', i, 'person ' + (i + 1), answers.excluded.length > 1) + '</div>';
      }).join('') + '</div>';
      return stepHead('People who receive nothing', 'Your codicil states that each person listed receives nothing under your will. In many states a spouse, and sometimes a minor child, has rights under state law that a will can’t take away.') +
        field('People', rows + addBtn('excluded', '+ Add another person'));
    },
    gifts: function () {
      return stepHead('Specific gifts', '') +
        (answers.doAddGifts ? field('Gifts to add', giftRows('addGifts', 'What, for example my grandmother’s ring, or $5,000') + addBtn('addGifts', '+ Add another gift')) : '') +
        (answers.doRemoveGifts ? field('Gifts in your will to cancel', giftRows('removeGifts', 'The gift as your will describes it') + addBtn('removeGifts', '+ Add another'), 'A cancelled gift becomes part of what’s left.') : '');
    },
    signing: function () {
      var st = states.map[answers.state];
      return stepHead('Signing', st ? 'You sign in front of ' + numWord(st.witnesses) + ' witnesses' + (st.selfProving ? ' and a notary' : '') + ', like your will.' : '') + signDateField();
    },
    review: function () {
      var v = buildVarsCodicil(answers, states);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      var ch = [v.do_executor ? 'Personal representative' : '', v.do_guardian ? 'Guardian' : '', v.do_residue ? 'Who receives what’s left' : '', v.do_add_gifts ? 'Gifts added' : '', v.do_remove_gifts ? 'Gifts cancelled' : '', v.do_backups ? 'Backup beneficiaries' : '', v.do_young ? 'Young beneficiaries' : '', v.do_pets ? 'Pets' : '', v.do_exclude ? 'People who receive nothing' : ''].filter(Boolean).join(', ');
      return stepHead('Your codicil is ready to review', 'Read every word, then follow your signing steps.') +
        '<div class="sum">' +
        row('Codicil', esc(v.ordinal + ' Codicil to the will of ' + v.name), 'will') +
        row('Will dated', esc(v.will_date), 'will') +
        row('Changes', esc(ch), 'changes') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateCodicil(id) {
    var a = answers, e = [], st = states.map[a.state];
    if (id === 'start') {
      if (!st) e.push('Choose your state.');
      else if (!st.supported) e.push(st.note || 'We can’t offer this in that state yet.');
      if (!a.origin) e.push('Answer whether your will was made on Tovakin.');
      if (!a.willType) e.push('Answer whether your will leaves what’s left to a living trust.');
      if (!a.ageOk) e.push('Confirm that you are 18 or older.');
      if (!a.freeOk) e.push('Confirm that you are making this codicil of your own free will.');
      if (!a.willOk) e.push('Confirm that your will is signed and you haven’t revoked it.');
      if (!e.length && a.origin === 'TOVAKIN') codicilFillFromTovakin(a);
    } else if (id === 'will') {
      if (clean(a.name).length < 2) e.push('Enter your full legal name.');
      if (!clean(a.county)) e.push('Choose the county where you live.');
      if (!a.willDate) e.push('Enter the date you signed your will.');
      if (!a.hasPrior) e.push('Answer whether you have signed a codicil to this will before.');
      if (a.hasPrior === 'yes' && !codicilPrior(a).length) e.push('Enter the date of each earlier codicil, or answer No.');
    } else if (id === 'changes') {
      if (!(a.doExecutor || a.doGuardian || a.doAddGifts || a.doRemoveGifts || (a.doResidue && a.willType !== 'POUROVER') || (a.doBackups && codicilBackupsOk(a)) || a.doYoung || a.doPets || a.doExclude)) e.push('Choose at least one change.');
    } else if (id === 'executor') {
      if (!clean(a.newExecutor)) e.push('Enter the new personal representative’s name.');
      if (!a.hasAltExecutor) e.push('Answer whether to name a backup.');
      if (a.hasAltExecutor === 'yes' && !clean(a.altExecutor)) e.push('Enter the backup’s name, or answer No.');
      if (!a.keepPrior) e.push('Choose whether to keep or remove the personal representatives named in your will now.');
    } else if (id === 'guardian') {
      if (!clean(a.newGuardian)) e.push('Enter the new guardian’s name.');
      if (!a.hasAltGuardian) e.push('Answer whether to name a backup.');
      if (a.hasAltGuardian === 'yes' && !clean(a.altGuardian)) e.push('Enter the backup’s name, or answer No.');
    } else if (id === 'residue') {
      var named = (a.beneficiaries || []).filter(function (b) { return clean(b.name); });
      if (!named.length) e.push('Enter at least one beneficiary.');
      if (named.some(function (b) { return !(parseFloat(b.share) > 0); })) e.push('Enter a share for each beneficiary.');
      if (Math.abs(amendShareTotal(a) - 100) > 0.01) e.push('The shares must add up to 100. They now add up to ' + fmtShare(amendShareTotal(a)) + '.');
      if (!a.lapse) e.push('Choose what happens to the share of a beneficiary who dies first.');
    } else if (id === 'gifts') {
      var full = function (g) { return clean(g.item) && clean(g.recipient); };
      if (a.doAddGifts && !(a.addGifts || []).some(full)) e.push('Enter at least one gift to add, with who receives it.');
      if (a.doRemoveGifts && !(a.removeGifts || []).some(full)) e.push('Enter at least one gift to cancel, with who it was to.');
    } else if (id === 'backups') {
      if (!(a.backups || []).some(function (b) { return clean(b.beneficiary) && clean(b.backup); })) e.push('Enter at least one beneficiary and their backup.');
      if ((a.backups || []).some(function (b) { return !clean(b.beneficiary) !== !clean(b.backup); })) e.push('Enter both a beneficiary and a backup on each line, or remove the line.');
    } else if (id === 'young') {
      if (!YOUNG_AGE_WORDS[parseInt(a.youngAge, 10)]) e.push('Choose the age young beneficiaries receive their share.');
      if (!clean(a.youngTrustee)) e.push('Enter who manages it until then.');
      if (!a.hasAltYoungTrustee) e.push('Answer whether to name a backup.');
      if (a.hasAltYoungTrustee === 'yes' && !clean(a.altYoungTrustee)) e.push('Enter the backup’s name, or answer No.');
    } else if (id === 'pets') {
      if (!clean(a.petCaretaker)) e.push('Enter who should take your pets.');
      if (!a.hasPetAlt) e.push('Answer whether to name a backup.');
      if (a.hasPetAlt === 'yes' && !clean(a.petAltCaretaker)) e.push('Enter the backup’s name, or answer No.');
      if (!a.petGiftYes) e.push('Answer whether to leave the caretaker some money.');
      if (a.petGiftYes === 'yes' && !money(a.petGift)) e.push('Enter the amount as a number, or answer No.');
    } else if (id === 'exclude') {
      if (!(a.excluded || []).some(function (x) { return clean(x.name); })) e.push('Enter at least one person.');
    }
    return e;
  }

  /* ---------- put the chosen kind together ---------- */
  /* PETS (will, single trust, joint trust): an optional caretaker for the person's pets, a backup, and an
     optional sum of money given to whoever takes them -- with a request, not a requirement, that it be used
     for their care (no pet trust, nothing enforceable). */
  /* a dollar amount as the document shows it: "5000", "$5,000" or "5,000.50" all become "$5,000" / "$5,000.50" */
  function money(x) {
    var n = parseFloat(String(x || '').replace(/[^\d.]/g, ''));
    if (!(n > 0)) return '';
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  }
  var PET_EMPTY = { hasPets: '', petDescription: '', petCaretaker: '', petAltCaretaker: '', petGiftYes: '', petGift: '' };
  function petsScreen() {
    var a = answers;
    var h = stepHead('Do you want to name someone to care for your pets?', 'This names a person to take your pets.') +
      pills('hasPets', [['yes', 'Yes'], ['no', 'No']], true);
    if (a.hasPets !== 'yes') return h;
    h += field('Your pets <em>(optional)</em>', text('petDescription', 'For example, a dog named Max and a cat named Luna'), 'Leave blank to cover any pets you have at the time.') +
      field('Who should take your pets?', text('petCaretaker', 'Full name')) +
      field('A backup, if that person can’t <em>(optional)</em>', text('petAltCaretaker', 'Full name')) +
      field('Do you want to leave the caretaker some money for the pets’ care?', pills('petGiftYes', [['yes', 'Yes'], ['no', 'No']], true));
    if (a.petGiftYes === 'yes') h += field('How much?', '<span class="money"><b>$</b><input class="input" data-k="petGift" value="' + val(a.petGift) + '" placeholder="5,000" inputmode="decimal" autocomplete="off" aria-label="Amount in dollars"></span>', 'Type the amount; the dollar sign is added for you. It goes to whoever takes your pets, with a request that it be used for their care.');
    return h + '<p class="hint">If you have any legal questions about your particular circumstances we recommend that you seek a qualified attorney to assist you.</p>';
  }
  function petsErrors(a, e) {
    if (!a.hasPets) { e.push('Answer whether you want to name someone to care for your pets.'); return; }
    if (a.hasPets !== 'yes') return;
    if (!clean(a.petCaretaker)) e.push('Enter the name of the person who should take your pets.');
    if (!a.petGiftYes) e.push('Answer whether you want to leave the caretaker some money.');
    if (a.petGiftYes === 'yes' && !money(a.petGift)) e.push('Enter the amount for the pets’ care as a number, or answer No.');
  }
  function petVars(a, v) {
    v.has_pets = a.hasPets === 'yes' && !!clean(a.petCaretaker);
    v.pet_caretaker = clean(a.petCaretaker);
    v.pet_description = clean(a.petDescription); v.has_pet_description = !!v.pet_description;
    v.pet_alt_caretaker = clean(a.petAltCaretaker); v.has_pet_alt = !!v.pet_alt_caretaker;
    v.pet_gift = money(a.petGift); v.has_pet_gift = v.has_pets && a.petGiftYes === 'yes' && !!v.pet_gift;
  }
  Object.assign(EMPTY_WILL, PET_EMPTY); Object.assign(EMPTY_TRUST, PET_EMPTY); Object.assign(EMPTY_TRUST_JOINT, PET_EMPTY);
  /* ---------- TRANSFER ON DEATH DEED (Texas) ---------- */
  /* tod-deed.html, will/todd-template.js (14 Dec 2026, Greg). Texas only for now: the deed follows Texas Estates
     Code chapter 114 and Texas recording rules. One deed covers one property, owned by one person or two. Sold
     at $79 per deed (GV_PLANS.docTier: doc79), the same for one owner or a couple. To open another state, add it
     to TODD_STATES and give the template that state's text. */
  var TODD_STATES = { 'Texas': 1 };
  var EMPTY_TODD = {
    state: '', ageOk: false, freeOk: false,
    owners: '', name: '', address: '', name2: '', sameAddress2: '', address2: '', married: '', spouseName: '', spouseFirst: '',
    county: '', street: '', legal: '', priorRef: '',
    bens: [{ name: '', rel: '', address: '', share: '' }], shareMode: '',
    lapse: '', alts: [{ name: '', rel: '', address: '' }], hasAlts: '',
    returnTo: '', returnName: '', returnAddress: '',
    signingCounty: '', signCountyOther: false, signingDate: ''
  };
  var ROWS_TODD = { bens: { name: '', rel: '', address: '', share: '' }, alts: { name: '', rel: '', address: '' } };
  var STEPS_TODD = [
    { id: 'start', label: 'The property’s state' },
    { id: 'owners', label: 'Owners' },
    { id: 'property', label: 'The property' },
    { id: 'bens', label: 'Beneficiaries' },
    { id: 'backup', label: 'If a beneficiary dies first' },
    { id: 'signing', label: 'Signing and recording' },
    { id: 'review', label: 'Review and sign' }
  ];
  function toddBens(a) { return (a.bens || []).filter(function (b) { return clean(b.name); }); }
  function toddAlts(a) { return (a.alts || []).filter(function (b) { return clean(b.name); }); }
  function toddPct(x) { var n = parseFloat(String(x == null ? '' : x).replace(/[^0-9.]/g, '')); return isNaN(n) ? 0 : n; }
  function toddPersonLine(b, share) {
    var rel = clean(b.rel);
    return clean(b.name) + (rel ? ' (' + rel + ')' : '') + ', whose mailing address is ' + clean(b.address) + (share ? ', ' + share + ' percent' : '');
  }
  function buildVarsTodd(a, states) {
    var v = {}, st = states.map[a.state] || null;
    v.state = st ? st.name : '';
    v.signing_state = v.state ? trustSlug(v.state) : '';
    v.two_owners = a.owners === 'TWO';
    v.owner1 = clean(a.name);
    v.owner2 = v.two_owners ? clean(a.name2) : '';
    v.owner1_address = clean(a.address);
    v.owner2_address = v.two_owners ? (a.sameAddress2 === 'no' ? clean(a.address2) : v.owner1_address) : '';
    v.married = v.two_owners && a.married === 'yes';
    v.spouse_first = v.married && a.spouseFirst === 'yes';
    v.owners_text = [v.owner1, v.owner2].filter(Boolean).join(' and ');
    v.prop_county = clean(a.county).replace(/\s+county$/i, '');
    v.street = clean(a.street); v.has_street = !!v.street;
    v.legal_paras = String(a.legal || '').split(/\n\s*\n/).map(function (p) { return { legal_para: clean(p) }; }).filter(function (p) { return p.legal_para; });
    v.prior_ref = clean(a.priorRef); v.has_prior_ref = !!v.prior_ref;
    var bens = toddBens(a);
    v.shares_equal = a.shareMode !== 'PCT' || bens.length < 2;
    v.bens = bens.map(function (b) { return { ben_line: toddPersonLine(b, v.shares_equal ? '' : fmtShare(toddPct(b.share))) + '.' }; });
    v.single_ben = bens.length < 2; v.many_bens = bens.length > 1;
    v.lapse = a.lapse || 'NONE';
    if (v.lapse === 'OTHERS' && v.single_ben) v.lapse = 'NONE';
    var alts = a.hasAlts === 'yes' ? toddAlts(a) : [];
    v.alts = alts.map(function (b) { return { alt_line: toddPersonLine(b, '') + '.' }; });
    v.has_alts = alts.length > 0; v.single_alt = alts.length === 1;
    v.signing_date = a.signingDate ? longDate(a.signingDate) : '';
    v.notary_date = v.signing_date || '____________________';
    var sc = clean(a.signingCounty).replace(/\s+county$/i, '');
    v.notary_county = sc || '____________________________';
    var me = a.returnTo !== 'OTHER';
    v.return_name = me ? v.owners_text : clean(a.returnName);
    v.return_address = me ? v.owner1_address : clean(a.returnAddress);
    v.name = v.owner1;
    return v;
  }
  var RENDER_TODD = {
    start: function () {
      var opts = '<option value="">Choose the state</option>' + states.list.map(function (s) {
        var ok = !!TODD_STATES[s.name] && (s.supported || s.closed);
        return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (ok ? '' : ' disabled') + '>' + esc(s.name) + (ok ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('Where is the property?', 'A transfer on death deed names who receives a piece of real estate when you die, without probate. It follows the law of the state where the property is. We offer it for Texas property for now.') +
        field('State where the property is', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        '<div class="checks">' +
        (ABOUT_OK ? '' : '<label class="check"><input type="checkbox" data-k="ageOk"' + (answers.ageOk ? ' checked' : '') + '><span>I am 18 or older.</span></label>' +
        '<label class="check"><input type="checkbox" data-k="freeOk"' + (answers.freeOk ? ' checked' : '') + '><span>I am signing this deed of my own free will.</span></label>') +
        '</div>' +
        '<p class="hint">You must sign it yourself. In Texas, an agent under a power of attorney can’t sign a transfer on death deed for you.</p>';
    },
    owners: function () {
      var a = answers;
      var h = stepHead('Who owns the property?', 'List everyone whose name is on the current deed and who is signing this one. Use your names exactly as they appear on your current deed.') +
        field('How many owners are signing?', pills('owners', [['ONE', 'Just me'], ['TWO', 'Two of us']], true));
      if (!a.owners) return h;
      h += field(a.owners === 'TWO' ? 'First owner’s full legal name' : 'Your full legal name', text('name', 'Full legal name')) +
        field(a.owners === 'TWO' ? 'First owner’s mailing address' : 'Your mailing address', text('address', 'Street, city, state and ZIP'));
      if (a.owners === 'TWO') {
        h += field('Second owner’s full legal name', text('name2', 'Full legal name')) +
          field('Does the second owner have the same mailing address?', pills('sameAddress2', [['yes', 'Yes'], ['no', 'No']], true)) +
          (a.sameAddress2 === 'no' ? field('Second owner’s mailing address', text('address2', 'Street, city, state and ZIP')) : '') +
          field('Are the two of you married to each other?', pills('married', [['yes', 'Yes'], ['no', 'No']], true));
        if (a.married === 'yes') h += field('When the first of you dies, should that person’s share go to the other first?', pills('spouseFirst', [['yes', 'Yes, to the surviving spouse first'], ['no', 'No, straight to our beneficiaries']], true),
          'If you answer yes, the surviving spouse receives the first spouse’s share, and your beneficiaries receive the whole property when the surviving spouse dies.');
      } else {
        h += field('Are you married?', pills('married', [['yes', 'Yes'], ['no', 'No']], true));
        if (a.married === 'yes') h += '<p class="hint"><strong>Married?</strong> In Texas, a home or other property bought during a marriage is usually community property, owned half by each spouse. A deed signed by one spouse covers only that spouse’s share. If your spouse is on the current deed, or the property is your home, choose “Two of us” so both of you sign. If you’re not sure, ask a Texas attorney before you sign.</p>';
      }
      return h;
    },
    property: function () {
      return stepHead('The property', 'Copy the legal description exactly from your current deed. Don’t use the description from a tax bill or appraisal district record; it is often incomplete.') +
        field('County where the property is', countySelect('county')) +
        field('Street address <em>(optional)</em>', text('street', 'For example, 123 Main Street, Austin, Texas 78701'), 'For reference only. The legal description is what transfers the property.') +
        field('Legal description', '<textarea class="input" data-k="legal" rows="6" placeholder="For example: Lot 7, Block 3, Oak Hill Addition, an addition to the City of Austin, Travis County, Texas, according to the map or plat recorded in Volume 12, Page 34, Plat Records of Travis County, Texas.">' + val(answers.legal) + '</textarea>',
          'Type it word for word, including any “save and except” wording. Leave a blank line between paragraphs if it has more than one.') +
        field('Recording information for your current deed <em>(optional)</em>', text('priorRef', 'For example, Document No. 2015012345'), 'Printed on your current deed by the clerk: a document or instrument number, or a volume and page.');
    },
    bens: function () {
      var a = answers, many = a.bens.length > 1;
      var rows = '<div class="rowset">' + a.bens.map(function (b, i) {
        return '<div class="rowitem stack">' +
          '<input class="input" data-list="bens" data-i="' + i + '" data-f="name" value="' + val(b.name) + '" placeholder="Full legal name" aria-label="Beneficiary ' + (i + 1) + ' name">' +
          '<input class="input" data-list="bens" data-i="' + i + '" data-f="rel" value="' + val(b.rel) + '" placeholder="Relationship to you, optional (for example, daughter)" aria-label="Beneficiary ' + (i + 1) + ' relationship">' +
          '<input class="input" data-list="bens" data-i="' + i + '" data-f="address" value="' + val(b.address) + '" placeholder="Mailing address: street, city, state and ZIP" aria-label="Beneficiary ' + (i + 1) + ' mailing address">' +
          (many && a.shareMode === 'PCT' ? '<input class="input" inputmode="decimal" data-list="bens" data-i="' + i + '" data-f="share" value="' + val(b.share) + '" placeholder="Share, in percent (for example, 50)" aria-label="Beneficiary ' + (i + 1) + ' share percent">' : '') +
          rm('bens', i, 'beneficiary ' + (i + 1), many) + '</div>';
      }).join('') + '</div>';
      return stepHead('Who receives the property?', 'These are your primary beneficiaries. Texas requires a mailing address for each one on the recorded deed.') +
        field('Primary beneficiaries', rows + addBtn('bens', '+ Add another beneficiary')) +
        (many ? field('How should they share it?', pills('shareMode', [['EQUAL', 'Equal shares'], ['PCT', 'Different percentages']], true)) : '') +
        '<p class="hint">A beneficiary can be a person, a charity, or the trustee of a trust. To leave the property to your living trust, name the trustee, for example “Maria Alvarez, Trustee of the Alvarez Family Trust dated May 1, 2024.”</p>';
    },
    backup: function () {
      var a = answers, many = toddBens(a).length > 1;
      var opts = [['DESC', 'To that beneficiary’s children and other descendants']];
      if (many) opts.push(['OTHERS', 'To my other primary beneficiaries']);
      opts.push(['NONE', 'Nothing more. Use only my backup beneficiaries, if I name any']);
      var h = stepHead('If a beneficiary dies before you', 'A beneficiary must outlive you by 120 hours to receive the property. Choose what happens to a share when a beneficiary doesn’t.') +
        field('If a primary beneficiary dies before you, their share goes…', pills('lapse', opts, true)) +
        field('Do you want to name backup beneficiaries, in case none of your primary beneficiaries' + (a.lapse === 'DESC' ? ' or their descendants' : '') + ' outlive you?', pills('hasAlts', [['yes', 'Yes'], ['no', 'No']], true));
      if (a.hasAlts === 'yes') {
        h += field('Backup beneficiaries', '<div class="rowset">' + a.alts.map(function (b, i) {
          return '<div class="rowitem stack">' +
            '<input class="input" data-list="alts" data-i="' + i + '" data-f="name" value="' + val(b.name) + '" placeholder="Full legal name" aria-label="Backup ' + (i + 1) + ' name">' +
            '<input class="input" data-list="alts" data-i="' + i + '" data-f="rel" value="' + val(b.rel) + '" placeholder="Relationship to you, optional" aria-label="Backup ' + (i + 1) + ' relationship">' +
            '<input class="input" data-list="alts" data-i="' + i + '" data-f="address" value="' + val(b.address) + '" placeholder="Mailing address: street, city, state and ZIP" aria-label="Backup ' + (i + 1) + ' mailing address">' +
            rm('alts', i, 'backup ' + (i + 1), a.alts.length > 1) + '</div>';
        }).join('') + '</div>' + addBtn('alts', '+ Add another backup'), 'Two or more backups share equally.');
      }
      return h + '<p class="hint">If no one named in the deed can receive the property, it passes under your will, or under Texas law if you have no will.</p>';
    },
    signing: function () {
      var a = answers;
      return stepHead('Signing and recording', 'You sign in front of a notary, then record the deed with the county clerk where the property is. The clerk mails the original back after recording.') +
        field('Where should the clerk mail the recorded deed?', pills('returnTo', [['ME', a.owners === 'TWO' ? 'To us, at the first owner’s address' : 'To me, at my mailing address'], ['OTHER', 'To someone else']], true)) +
        (a.returnTo === 'OTHER' ? field('Name', text('returnName', 'Full name')) + field('Mailing address', text('returnAddress', 'Street, city, state and ZIP')) : '') +
        field('County where you’ll sign', countySelect('signingCounty'), 'Usually the county where you live. This goes on the notary’s certificate.') +
        signDateField();
    },
    review: function () {
      var v = buildVarsTodd(answers, states);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      return stepHead('Your transfer on death deed is ready to review', 'Read every word, check the legal description against your current deed, then follow your signing and recording steps.') +
        '<div class="sum">' +
        row('Owner' + (v.two_owners ? 's' : ''), esc(v.owners_text), 'owners') +
        row('Property', esc((v.has_street ? v.street + ', ' : '') + (v.prop_county ? v.prop_county + ' County, ' : '') + v.state), 'property') +
        row('Primary beneficiar' + (v.many_bens ? 'ies' : 'y'), esc(toddBens(answers).map(function (b) { return clean(b.name); }).join(', ')), 'bens') +
        row('Backup beneficiar' + (v.single_alt ? 'y' : 'ies'), v.has_alts ? esc(toddAlts(answers).map(function (b) { return clean(b.name); }).join(', ')) : 'None', 'backup') + '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateTodd(id) {
    var a = answers, e = [], st = states.map[a.state];
    var addrOk = function (x) { return clean(x).length >= 10 && /\d/.test(x); };
    if (id === 'start') {
      if (!st) e.push('Choose the state where the property is.');
      else if (!TODD_STATES[a.state]) e.push('We can’t offer a transfer on death deed for property in ' + a.state + ' yet.');
      else if (window.GVClosedState && window.GVClosedState(a.state)) e.push(window.GVClosedState(a.state));
      if (!a.ageOk) e.push('Confirm that you are 18 or older.');
      if (!a.freeOk) e.push('Confirm that you are signing this deed of your own free will.');
    } else if (id === 'owners') {
      if (!a.owners) e.push('Answer how many owners are signing.');
      if (clean(a.name).length < 2) e.push(a.owners === 'TWO' ? 'Enter the first owner’s full legal name.' : 'Enter your full legal name.');
      if (!addrOk(a.address)) e.push('Enter a full mailing address: street, city, state and ZIP.');
      if (a.owners === 'TWO') {
        if (clean(a.name2).length < 2) e.push('Enter the second owner’s full legal name.');
        if (!a.sameAddress2) e.push('Answer whether the second owner has the same mailing address.');
        if (a.sameAddress2 === 'no' && !addrOk(a.address2)) e.push('Enter the second owner’s full mailing address.');
        if (!a.married) e.push('Answer whether the two of you are married to each other.');
        if (a.married === 'yes' && !a.spouseFirst) e.push('Answer whether the first spouse’s share should go to the other spouse first.');
      } else if (a.owners === 'ONE' && !a.married) e.push('Answer whether you are married.');
    } else if (id === 'property') {
      if (!clean(a.county)) e.push('Choose the county where the property is.');
      if (clean(a.legal).length < 20) e.push('Enter the full legal description from your current deed.');
    } else if (id === 'bens') {
      var bens = toddBens(a);
      if (!bens.length) e.push('Name at least one beneficiary.');
      bens.forEach(function (b, i) { if (!addrOk(b.address)) e.push('Enter a full mailing address for ' + clean(b.name) + '.'); });
      if (bens.length > 1 && !a.shareMode) e.push('Answer how your beneficiaries should share the property.');
      if (bens.length > 1 && a.shareMode === 'PCT') {
        var sum = bens.reduce(function (t, b) { return t + toddPct(b.share); }, 0);
        if (bens.some(function (b) { return !(toddPct(b.share) > 0); })) e.push('Enter a percentage for each beneficiary.');
        else if (Math.abs(sum - 100) > 0.01) e.push('The percentages add up to ' + fmtShare(sum) + '%. They must add up to 100%.');
      }
    } else if (id === 'backup') {
      if (!a.lapse || (a.lapse === 'OTHERS' && toddBens(a).length < 2)) e.push('Choose what happens if a beneficiary dies before you.');
      if (!a.hasAlts) e.push('Answer whether you want to name backup beneficiaries.');
      if (a.hasAlts === 'yes') {
        var alts = toddAlts(a);
        if (!alts.length) e.push('Name at least one backup beneficiary, or answer No.');
        alts.forEach(function (b) { if (!addrOk(b.address)) e.push('Enter a full mailing address for ' + clean(b.name) + '.'); });
      }
    } else if (id === 'signing') {
      if (!a.returnTo) e.push('Choose where the clerk should mail the recorded deed.');
      if (a.returnTo === 'OTHER' && (!clean(a.returnName) || !addrOk(a.returnAddress))) e.push('Enter the name and full mailing address for the recorded deed.');
      if (!clean(a.signingCounty)) e.push('Choose the county where you’ll sign.');
    }
    return e;
  }
  /* ---------- MINOR TRAVEL AND MEDICAL AUTHORIZATION (27 Dec 2026) ---------- */
  /* minor-travel.html, will/minortravel-template.js. Two parts signed separately: a travel consent (every state) and a
     medical power of attorney for the child's caregiver. The medical part is left out when the child travels with a
     parent, who already has that authority, and in MINOR_TRAVEL_ONLY: those states have their own form or rules for it.
     Notary certificates follow the state where each person signs; witnesses follow the child's home state. */
  var MINOR_TRAVEL_ONLY = { 'Delaware': 1, 'Tennessee': 1, 'Texas': 1, 'Virginia': 1 };
  var MINOR_WITNESS_STATES = { 'Massachusetts': 1, 'Maryland': 1, 'New York': 1, 'South Carolina': 1 };
  /* these states' certificates describe one person, so each signer gets one even when everyone signs together */
  var MINOR_ONE_PER_SIGNER = { 'Hawaii': 1, 'Massachusetts': 1, 'South Dakota': 1 };
  var MINOR_MAX_DAYS = 60;   /* the shortest limit of any state served (Massachusetts), used everywhere */
  var MINOR_ELSEWHERE = 'ELSEWHERE';
  var EMPTY_MINOR = {
    state: '', travelWith: '', parentOk: false, ageOk: false, freeOk: false,
    childName: '', childDob: '', childBirthplace: '', childAddress: '', passport: '',
    name: '', p1Same: '', address: '', phone: '', email: '',
    signers: '', oneReason: '', court: '', orderDate: '', whyUnavailable: '',
    p2Name: '', p2Same: '', p2Address: '', p2Phone: '', p2Email: '',
    adultName: '', adultRel: '', adultPhone: '', adultAddress: '', carrier: '',
    destinations: '', abroad: '', depart: '', ret: '', flights: '', staying: '',
    careSame: '', careName: '', careRel: '', carePhone: '', careAddress: '',
    hasBackup: '', backupName: '', backupRel: '', backupPhone: '', backupAddress: '',
    routine: '', hasActivities: '', activities: '', noActivities: '', limits: '', medicalEnd: '',
    mAllergies: '', mMedications: '', mConditions: '', mTetanus: '', mDoctor: '', mDentist: '', mInsurance: '', mContact: '',
    parentsTogether: '', careTogether: '', placeParents: '', placeP1: '', placeP2: '', placeCare: '', placeBackup: ''
  };
  function minorWithParent(a) { return a.travelWith === 'PARENT'; }
  function minorMedical(a) { return !minorWithParent(a) && !MINOR_TRAVEL_ONLY[a.state]; }
  function minorTwoSign(a) { return !minorWithParent(a) && a.signers !== 'ONE'; }
  function minorApart(a) { return minorTwoSign(a) && a.parentsTogether === 'no'; }
  function minorCareApart(a) { return minorMedical(a) && (minorApart(a) || a.careTogether === 'no'); }
  function minorDate(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function minorAddDays(iso, n) {
    var d = minorDate(iso); if (!d) return '';
    d.setDate(d.getDate() + n);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function minorToday() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  /* the child's age on a date (dates written yyyy-mm-dd) */
  function minorAge(dob, on) {
    if (!minorDate(dob) || !minorDate(on)) return null;
    return (+on.slice(0, 4)) - (+dob.slice(0, 4)) - (on.slice(5) < dob.slice(5) ? 1 : 0);
  }
  function minorEnd(a) { return a.medicalEnd || a.ret; }
  function minorConsents(a) { var n = minorAge(a.childDob, a.depart || minorToday()); return minorMedical(a) && n !== null && n >= 14; }
  function minorCare(a) {
    return a.careSame === 'no' ? { name: clean(a.careName), rel: clean(a.careRel), phone: clean(a.carePhone), address: clean(a.careAddress) }
      : { name: clean(a.adultName), rel: clean(a.adultRel), phone: clean(a.adultPhone), address: clean(a.adultAddress) };
  }
  var STEPS_MINOR = [
    { id: 'start', label: 'The trip and the child’s home' },
    { id: 'child', label: 'The child' },
    { id: 'parents', label: 'The parents' },
    { id: 'adult', label: 'The adult', show: function (a) { return !minorWithParent(a); } },
    { id: 'trip', label: 'The trip' },
    { id: 'caregiver', label: 'Medical caregiver', show: minorMedical },
    { id: 'powers', label: 'What the caregiver may do', show: minorMedical },
    { id: 'facts', label: 'Medical facts', show: minorMedical },
    { id: 'signing', label: 'Signing' },
    { id: 'review', label: 'Review and sign' }
  ];
  /* one notary certificate for each signing: groups is a list of { names, place } */
  function minorNotary(groups, home, doc) {
    var out = [];
    groups.forEach(function (g) {
      var place = g.place || home, names = g.names.filter(Boolean);
      var slug = !place ? '' : place === MINOR_ELSEWHERE ? MINOR_ELSEWHERE : trustSlug(place);
      (MINOR_ONE_PER_SIGNER[place] && names.length ? names.map(function (n) { return [n]; }) : [names]).forEach(function (list) {
        out.push({ block_state: slug, block_signers: list.length > 2 ? list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1] : list.join(' and '), block_doc: doc });
      });
    });
    return out;
  }
  function buildVarsMinor(a, states) {
    var v = {}, st = states.map[a.state] || null, HAND = '______________________________';
    var home = st ? st.name : '', two = minorTwoSign(a), apart = minorApart(a), med = minorMedical(a);
    function same(k, own) { return a[k] === 'no' ? clean(own) : clean(a.childAddress); }
    v.state = home; v.home_state = home ? trustSlug(home) : '';
    v.child = clean(a.childName); v.child_dob = longDate(a.childDob); v.child_birthplace = clean(a.childBirthplace);
    v.child_address = clean(a.childAddress); v.passport = clean(a.passport);
    v.p1 = clean(a.name); v.p1_phone = clean(a.phone); v.p1_address = same('p1Same', a.address);
    v.p1_contact = [v.p1_phone, clean(a.email)].filter(Boolean).join(', ');
    v.p2 = clean(a.p2Name); v.p2_phone = clean(a.p2Phone); v.p2_address = same('p2Same', a.p2Address);
    v.p2_contact = [v.p2_phone, clean(a.p2Email)].filter(Boolean).join(', ');
    v.with_parent = minorWithParent(a); v.two_sign = two; v.two_named = two || v.with_parent; v.one_signer = !two;
    v.travel_with = a.travelWith || 'ADULT';
    v.adult = clean(a.adultName); v.adult_rel = clean(a.adultRel); v.adult_phone = clean(a.adultPhone); v.adult_address = clean(a.adultAddress);
    v.carrier = clean(a.carrier);
    v.destinations = clean(a.destinations); v.abroad = a.abroad === 'yes';
    v.depart = longDate(a.depart); v['return'] = longDate(a.ret); v.travel_end = longDate(minorAddDays(a.ret, 7));
    v.flights = clean(a.flights).replace(/\.$/, ''); v.staying = clean(a.staying);
    var why = { CUSTODY: 'I have sole legal custody under an order of ' + (clean(a.court) || '[court]') + ', dated ' + (longDate(a.orderDate) || '[date]') + ', a copy of which is attached',
      DIED: 'the other parent has died', ENDED: 'the other parent’s rights have been ended by a court',
      UNAVAILABLE: 'the other parent cannot be found, or is not willing and able to care for the child: ' + (clean(a.whyUnavailable).replace(/\.$/, '') || '[explanation]') }[a.oneReason] || '';
    v.one_reason_travel = v.with_parent ? 'the other parent is traveling with the child' : why;
    v.one_reason_medical = why;
    v.custody_order = v.one_signer && !v.with_parent && a.oneReason === 'CUSTODY';
    v.has_medical = med;
    var c = minorCare(a);
    v.caregiver = c.name; v.caregiver_rel = c.rel; v.caregiver_phone = c.phone; v.caregiver_address = c.address;
    v.has_backup = med && a.hasBackup === 'yes';
    v.backup = clean(a.backupName); v.backup_rel = clean(a.backupRel); v.backup_phone = clean(a.backupPhone); v.backup_address = clean(a.backupAddress);
    v.routine_care = a.routine === 'yes';
    v.activities = clean(a.activities).replace(/\.$/, ''); v.has_activities = a.hasActivities === 'yes' && !!v.activities;
    v.no_activities = clean(a.noActivities).replace(/\.$/, '');
    v.limits = clean(a.limits).replace(/\.$/, '') || 'None';
    v.medical_end = longDate(minorEnd(a));
    v.sign_after = minorEnd(a) ? longDate(minorAddDays(minorEnd(a), -MINOR_MAX_DAYS)) : '';
    v.m_allergies = clean(a.mAllergies) || HAND; v.m_medications = clean(a.mMedications) || HAND; v.m_conditions = clean(a.mConditions) || HAND;
    v.m_tetanus = clean(a.mTetanus) || HAND; v.m_doctor = clean(a.mDoctor) || HAND; v.m_dentist = clean(a.mDentist) || HAND;
    v.m_insurance = clean(a.mInsurance) || HAND; v.m_contact = clean(a.mContact) || HAND;
    v.child_consents = minorConsents(a);
    v.parents_apart = apart; v.any_apart = apart || minorCareApart(a);
    /* the notary certificates: one for the travel consent's signers, and its own set for the medical part */
    var parents = apart ? [{ names: [v.p1], place: a.placeP1 }, { names: [v.p2], place: a.placeP2 }] : [{ names: two ? [v.p1, v.p2] : [v.p1], place: a.placeParents }];
    v.travel_blocks = minorNotary(parents, home, 'Consent for a Minor to Travel');
    var others = [{ names: [v.caregiver], place: a.placeCare }].concat(v.has_backup ? [{ names: [v.backup], place: a.placeBackup }] : []);
    var groups = minorCareApart(a) ? parents.concat(others) : [{ names: parents[0].names.concat(others.map(function (o) { return o.names[0]; })), place: a.placeParents }];
    v.medical_blocks = med ? minorNotary(groups, home, 'Power of Attorney for a Minor’s Medical Care') : [];
    v.other_place = v.travel_blocks.concat(v.medical_blocks).some(function (b) { return b.block_state === MINOR_ELSEWHERE; });
    v.has_witness = med && !!MINOR_WITNESS_STATES[home];
    v.wit_address = home === 'New York';
    v.witness_blocks = !v.has_witness ? [] : (apart ? [v.p1, v.p2] : [two ? '' : v.p1]).map(function (n) { return { wit_parent: n || 'Each parent', wit_parent_mid: n || 'each parent' }; });
    return v;
  }
  /* someone who picks "Another adult" and then calls that adult the child's mother or father should choose "One parent"
     instead (27 Dec 2026). A nudge, not a block. Stepmother, grandmother, godfather and so on don't set it off. */
  function minorAdultIsParent(a) {
    return a.travelWith === 'ADULT' && /^(?:(?:the|my|his|her|their|child['\u2019]?s|other|birth|biological|adoptive|natural)\s+)*(?:mother|father|mom|mum|mommy|dad|daddy|parent)$/i.test(clean(a.adultRel).replace(/\.$/, ''));
  }
  function minorParentNote(a) {
    return '<strong>Is ' + esc(clean(a.adultName) || 'this adult') + ' the child’s parent?</strong> If so, change who the child is traveling with to “One parent.” This version is for an adult who isn’t a parent, so the document could contradict itself. <button type="button" class="link" data-goto="start">Change</button>';
  }
  function minorPerson(k, label, relHint) {
    return field(label, text(k + 'Name', 'Full name')) +
      field('Relationship to the child', text(k + 'Rel', relHint || 'For example, grandmother')) +
      (k === 'adult' ? '<div role="status"><p class="restored" id="minor-parent-note"' + (minorAdultIsParent(answers) ? '' : ' hidden') + '>' + minorParentNote(answers) + '</p></div>' : '') +
      field('Phone, day and night', '<input class="input" type="tel" data-k="' + k + 'Phone" value="' + val(answers[k + 'Phone']) + '" placeholder="(555) 555-0100" autocomplete="off">') +
      field('Address', text(k + 'Address', 'Street, city, state and ZIP'));
  }
  function minorDateField(k, label, hint) { return field(label, '<input class="input" type="date" data-k="' + k + '" value="' + val(answers[k]) + '">', hint); }
  function minorPlace(k, label) {
    var cur = answers[k] || answers.state;
    return field(label, '<select class="input" data-k="' + k + '" autocomplete="off">' + states.list.filter(function (s) { return s.supported; }).map(function (s) {
      return '<option value="' + esc(s.name) + '"' + (cur === s.name ? ' selected' : '') + '>' + esc(s.name) + '</option>';
    }).join('') + '<option value="' + MINOR_ELSEWHERE + '"' + (cur === MINOR_ELSEWHERE ? ' selected' : '') + '>Another state or country</option></select>');
  }
  var RENDER_MINOR = {
    start: function () {
      var a = answers;
      var opts = '<option value="">Choose the state</option>' + states.list.map(function (s) {
        var ok = s.supported || s.closed;
        return '<option value="' + esc(s.name) + '"' + (a.state === s.name ? ' selected' : '') + (ok ? '' : ' disabled') + '>' + esc(s.name) + (ok ? '' : ' (not available yet)') + '</option>';
      }).join('');
      return stepHead('Where does the child live, and who are they traveling with?', 'Make one authorization for each child.') +
        field('The child’s home state', '<select class="input" data-k="state" autocomplete="off" data-rerender>' + opts + '</select>') +
        field('Who is the child traveling with?', cards('travelWith', [
          ['ADULT', 'Another adult', 'A grandparent, relative, friend, coach or teacher'],
          ['PARENT', 'One parent', 'The other parent gives permission'],
          ['ALONE', 'No one', 'The child travels alone and is met by an adult']])) +
        (a.travelWith && a.state ? '<p class="hint">' + (minorWithParent(a) ? 'You’ll get a travel consent. The traveling parent can already make medical decisions, so no medical power of attorney is included.'
          : MINOR_TRAVEL_ONLY[a.state] ? 'You’ll get a travel consent. ' + esc(a.state) + ' has its own rules for letting another adult make a child’s medical decisions, so our medical power of attorney isn’t offered there.'
          : 'You’ll get a travel consent, and a medical power of attorney so the adult can get care for the child.') + '</p>' : '') +
        '<div class="checks">' +
        '<label class="check"><input type="checkbox" data-k="parentOk"' + (a.parentOk ? ' checked' : '') + '><span>I am the child’s parent or legal guardian.</span></label>' +
        (ABOUT_OK ? '' : '<label class="check"><input type="checkbox" data-k="ageOk"' + (a.ageOk ? ' checked' : '') + '><span>I am 18 or older.</span></label>' +
        '<label class="check"><input type="checkbox" data-k="freeOk"' + (a.freeOk ? ' checked' : '') + '><span>I am making this authorization of my own free will.</span></label>') +
        '</div>';
    },
    child: function () {
      return stepHead('About the child', 'Use the name on the child’s passport or birth certificate.') +
        field('Child’s full legal name', text('childName', 'Full name')) +
        minorDateField('childDob', 'Date of birth') +
        field('Home address', text('childAddress', 'Street, city, state and ZIP')) +
        field('Place of birth <em>(optional)</em>', text('childBirthplace', 'City and state, or country')) +
        field('Passport <em>(optional)</em>', text('passport', 'Number and country'), 'Helpful for travel outside the country.');
    },
    parents: function () {
      var a = answers, wp = minorWithParent(a);
      function contact(phoneK, emailK) {
        return field('Phone, day and night', '<input class="input" type="tel" data-k="' + phoneK + '" value="' + val(a[phoneK]) + '" placeholder="(555) 555-0100" autocomplete="off">') +
          field('Email <em>(optional)</em>', '<input class="input" type="email" data-k="' + emailK + '" value="' + val(a[emailK]) + '" placeholder="name@example.com" autocomplete="off">');
      }
      function addr(sameK, k) {
        return minorMedical(a) ? field('Same home address as the child?', pills(sameK, [['yes', 'Yes'], ['no', 'No']], true)) + (a[sameK] === 'no' ? field('Address', text(k, 'Street, city, state and ZIP')) : '') : '';
      }
      var h = stepHead(wp ? 'The parent giving permission' : 'The parents or legal guardians', wp ? 'The parent who isn’t traveling signs the consent.' : 'Everyone with legal custody of the child should sign.') +
        field('Your full legal name', text('name', 'Full name')) + addr('p1Same', 'address') + contact('phone', 'email');
      if (wp) return h + field('Name of the parent who is traveling with the child', text('p2Name', 'Full name')) + contact('p2Phone', 'p2Email');
      h += field('Who will sign?', pills('signers', [['TWO', 'Both parents or guardians'], ['ONE', 'Only me']], true), 'Divorced or separated parents can sign on different days and in different places.');
      if (a.signers === 'TWO') h += field('The other parent’s full legal name', text('p2Name', 'Full name')) + addr('p2Same', 'p2Address') + contact('p2Phone', 'p2Email');
      if (a.signers === 'ONE') {
        h += field('Why is only one parent signing?', cards('oneReason', [
          ['CUSTODY', 'I have sole legal custody', 'By court order. You’ll attach a copy.'],
          ['DIED', 'The other parent has died', ''],
          ['ENDED', 'A court ended the other parent’s rights', ''],
          ['UNAVAILABLE', 'The other parent isn’t available', 'They can’t be found, or aren’t willing and able to care for the child']]), 'If none of these is true, both parents need to sign.');
        if (a.oneReason === 'CUSTODY') h += field('Court', text('court', 'For example, Ada County District Court, Idaho')) + minorDateField('orderDate', 'Date of the order');
        if (a.oneReason === 'UNAVAILABLE') h += field('Explain in a few words', text('whyUnavailable', 'For example, no contact since 2021 and address unknown'));
      }
      return h;
    },
    adult: function () {
      var alone = answers.travelWith === 'ALONE';
      return stepHead(alone ? 'Who will meet the child?' : 'Who is the child traveling with?', alone ? 'The adult who picks the child up when they arrive.' : 'The adult who will be with the child on the trip.') +
        minorPerson('adult', 'Adult’s full legal name') +
        (alone ? field('Airline, train or bus company <em>(optional)</em>', text('carrier', 'For example, Alaska Airlines')) : '');
    },
    trip: function () {
      return stepHead('About the trip', 'The consent ends when the child gets home, and no later than 7 days after the return date, to allow for delays.') +
        field('Where is the child going?', text('destinations', 'For example, Paris and Rome')) +
        field('Is any of the trip outside the United States?', pills('abroad', [['yes', 'Yes'], ['no', 'No']], true)) +
        minorDateField('depart', 'Departure date') + minorDateField('ret', 'Return date') +
        field('Flights or other travel details <em>(optional)</em>', text('flights', 'For example, Delta 123 on June 3')) +
        field('Where will the child stay? <em>(optional)</em>', text('staying', 'Name, address and phone'));
    },
    caregiver: function () {
      var a = answers, who = clean(a.adultName) || 'the adult you named';
      return stepHead('Who can get medical care for the child?', 'The caregiver can consent to care if the child is sick or hurt. You keep all of your rights as a parent.') +
        field('Should this be ' + esc(who) + '?', pills('careSame', [['yes', 'Yes'], ['no', 'No, someone else']], true)) +
        (a.careSame === 'no' ? minorPerson('care', 'Caregiver’s full legal name') : '') +
        field('Name a backup caregiver?', pills('hasBackup', [['yes', 'Yes'], ['no', 'No']], true), 'The backup acts only if the first caregiver can’t.') +
        (a.hasBackup === 'yes' && a.state === 'Nevada' ? '<p class="hint">In Nevada, the short-term guardianship in this document names only the first caregiver, so a backup may not have authority there.</p>' : '') +
        (a.hasBackup === 'yes' ? minorPerson('backup', 'Backup caregiver’s full legal name', 'For example, aunt') : '');
    },
    powers: function () {
      var a = answers;
      return stepHead('What may the caregiver do?', 'The caregiver can always consent to emergency and urgent care that a licensed provider recommends.') +
        field('May the caregiver also consent to routine care for minor illness or injury?', pills('routine', [['yes', 'Yes'], ['no', 'No']], true)) +
        field('May the caregiver sign permission forms for activities, such as skiing or ziplining?', pills('hasActivities', [['yes', 'Yes'], ['no', 'No']], true)) +
        (a.hasActivities === 'yes' ? field('Activities you allow', text('activities', 'For example, skiing, ziplining and swimming')) +
          field('Activities you don’t allow <em>(optional)</em>', text('noActivities', 'For example, scuba diving')) : '') +
        field('Other instructions or limits <em>(optional)</em>', textarea('limits', 'For example, religious or personal objections to a treatment')) +
        minorDateField('medicalEnd', 'Last day of the caregiver’s medical authority <em>(optional)</em>', 'Leave blank to use the return date' + (a.ret ? ', ' + longDate(a.ret) : '') + '. It can’t last more than ' + MINOR_MAX_DAYS + ' days after the first parent signs.');
    },
    facts: function () {
      return stepHead('Medical facts for a doctor', 'All optional. Anything you leave blank prints as a line you can fill in by hand.') +
        field('Allergies', text('mAllergies', 'For example, penicillin, or None known')) +
        field('Medications and doses', text('mMedications', 'For example, albuterol inhaler, 2 puffs as needed')) +
        field('Conditions, past surgeries and special needs', text('mConditions', 'For example, asthma')) +
        field('Date of last tetanus shot', text('mTetanus', 'For example, August 2024')) +
        field('Regular doctor', text('mDoctor', 'Name and phone')) +
        field('Dentist', text('mDentist', 'Name and phone')) +
        field('Health insurance', text('mInsurance', 'Company, policyholder, member number and phone')) +
        field('Another emergency contact', text('mContact', 'Name, relationship and phone'));
    },
    signing: function () {
      var a = answers, two = minorTwoSign(a), med = minorMedical(a), apart = minorApart(a), bk = a.hasBackup === 'yes', cg = bk ? 'the caregiver and backup' : 'the caregiver';
      var h = stepHead('How will everyone sign?', 'Everyone signs in front of a notary. Each notary page is written for the state where that person signs.');
      if (two) h += field('Will both parents sign together, or apart?', pills('parentsTogether', [['yes', 'Together'], ['no', 'Apart']], true), 'Choose Apart if they’ll sign on different days or in different places. Each parent then gets a separate notary page.');
      if (apart) h += minorPlace('placeP1', 'Where will ' + esc(clean(a.name) || 'the first parent') + ' sign?') + minorPlace('placeP2', 'Where will ' + esc(clean(a.p2Name) || 'the second parent') + ' sign?');
      else if (!two || a.parentsTogether) h += minorPlace('placeParents', two ? 'Where will the parents sign?' : 'Where will you sign?');
      if (med && !apart && (!two || a.parentsTogether)) h += field('Will ' + cg + ' sign at the same time as the parent' + (two ? 's' : '') + '?', pills('careTogether', [['yes', 'Yes, together'], ['no', 'No, apart']], true));
      if (minorCareApart(a)) h += minorPlace('placeCare', 'Where will ' + esc(minorCare(a).name || 'the caregiver') + ' sign?') + (bk ? minorPlace('placeBackup', 'Where will ' + esc(clean(a.backupName) || 'the backup caregiver') + ' sign?') : '');
      if (med && MINOR_WITNESS_STATES[a.state]) h += '<p class="hint">For a child who lives in ' + esc(a.state) + ', two adult witnesses also watch each parent sign the medical power of attorney. A caregiver can’t be a witness.</p>';
      if (med && minorEnd(a)) h += '<p class="hint">For medical coverage through ' + longDate(minorEnd(a)) + ', no parent should sign before ' + longDate(minorAddDays(minorEnd(a), -MINOR_MAX_DAYS)) + '.</p>';
      return h;
    },
    review: function () {
      var v = buildVarsMinor(answers, states);
      var instr = toHtml(renderNodes(sign.nodes, v), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>');
      function row(label, value, goto) {
        return '<div class="sum-row"><div><span class="sum-l">' + label + '</span><span class="sum-v">' + (value || '<em>Not answered</em>') + '</span></div><button type="button" class="link" data-goto="' + goto + '">Change</button></div>';
      }
      return stepHead('Your authorization is ready to review', 'Read every word, then follow your signing steps.') +
        '<div class="sum">' +
        row('Includes', v.has_medical ? 'Travel consent and medical power of attorney' : 'Travel consent', 'start') +
        row('Child', esc(v.child + (v.state ? ', ' + v.state : '')), 'child') +
        row('Signed by', esc(v.two_sign ? v.p1 + ' and ' + v.p2 : v.p1), 'parents') +
        (v.with_parent ? row('Traveling with', esc(v.p2), 'parents') : row(v.travel_with === 'ALONE' ? 'Met by' : 'Traveling with', esc(v.adult), 'adult')) +
        row('Trip', esc([v.destinations, v.depart && v['return'] ? v.depart + ' to ' + v['return'] : ''].filter(Boolean).join(', ')), 'trip') +
        (v.has_medical ? row('Medical caregiver', esc(v.caregiver + (v.has_backup ? ' (backup: ' + v.backup + ')' : '')), 'caregiver') + row('Medical authority ends', esc(v.medical_end), 'powers') : '') +
        row('Signing', v.any_apart ? 'Apart' : 'Together', 'signing') + '</div>' +
        (minorAdultIsParent(answers) ? '<p class="restored">' + minorParentNote(answers) + '</p>' : '') +
        (!v.with_parent && MINOR_TRAVEL_ONLY[answers.state] ? '<p class="restored"><strong>This document gives permission to travel only.</strong> It doesn’t let the adult make medical decisions for your child. ' + esc(v.state) + ' has its own rules for that. Ask your child’s doctor or ' + (/^[AEIOU]/.test(v.state) ? 'an ' : 'a ') + esc(v.state) + ' attorney what they accept, and make sure the adult can reach you at any time.</p>' : '') +
        '<div class="actions">' +
        '<button type="button" class="btn btn-primary" data-pdf>Download PDF</button>' +
        '<button type="button" class="btn btn-secondary see-doc" data-pane="p">View your document</button></div>' +
        '<p class="hint export-status" id="export-status" role="status"></p>' +
        (draft ? '<p class="draft-inline">This is a preview. Your final copy, without the preview mark, downloads after checkout.</p>' : '') +
        '<div class="instr">' + instr + '</div>' +
        '<p class="reset"><button type="button" class="link" data-reset>Start over</button></p>';
    }
  };
  function validateMinor(id) {
    var a = answers, e = [], st = states.map[a.state], med = minorMedical(a);
    var addrOk = function (x) { return clean(x).length >= 8; }, key = function (n) { return clean(n).toLowerCase(); };
    function person(k, who) {
      if (clean(a[k + 'Name']).length < 2) e.push('Enter ' + who + '’s full legal name.');
      if (!clean(a[k + 'Rel'])) e.push('Enter ' + who + '’s relationship to the child.');
      if (!isCompletePhone(a[k + 'Phone'])) e.push('Enter a complete phone number for ' + who + '.');
      if (!addrOk(a[k + 'Address'])) e.push('Enter ' + who + '’s address.');
    }
    if (id === 'start') {
      if (!st) e.push('Choose the child’s home state.');
      else if (!st.supported) e.push(st.note || 'We can’t offer this document in that state yet.');
      if (!a.travelWith) e.push('Choose who the child is traveling with.');
      if (!a.parentOk) e.push('Confirm that you are the child’s parent or legal guardian.');
      if (!a.ageOk) e.push('Confirm that you are 18 or older.');
      if (!a.freeOk) e.push('Confirm that you are making this authorization of your own free will.');
    } else if (id === 'child') {
      if (clean(a.childName).length < 2) e.push('Enter the child’s full legal name.');
      if (!minorDate(a.childDob) || a.childDob > minorToday()) e.push('Enter the child’s date of birth.');
      else if (minorAge(a.childDob, minorToday()) >= 18) e.push('This document is for a child under 18.');
      if (!addrOk(a.childAddress)) e.push('Enter the child’s home address.');
    } else if (id === 'parents') {
      var wp = minorWithParent(a);
      if (clean(a.name).length < 2) e.push('Enter your full legal name.');
      if (med && !a.p1Same) e.push('Answer whether you live at the child’s address.');
      if (med && a.p1Same === 'no' && !addrOk(a.address)) e.push('Enter your address.');
      if (!isCompletePhone(a.phone)) e.push('Enter your complete phone number.');
      if (clean(a.email) && !isCompleteEmail(a.email)) e.push('Check your email address.');
      if (!wp && !a.signers) e.push('Choose who will sign.');
      if (wp || a.signers === 'TWO') {
        if (clean(a.p2Name).length < 2) e.push('Enter the other parent’s full legal name.');
        else if (key(a.p2Name) === key(a.name)) e.push('The two parents have the same name. Check both names.');
        if (!wp && med && !a.p2Same) e.push('Answer whether the other parent lives at the child’s address.');
        if (!wp && med && a.p2Same === 'no' && !addrOk(a.p2Address)) e.push('Enter the other parent’s address.');
        if (!isCompletePhone(a.p2Phone)) e.push('Enter a complete phone number for the other parent.');
        if (clean(a.p2Email) && !isCompleteEmail(a.p2Email)) e.push('Check the other parent’s email address.');
      }
      if (!wp && a.signers === 'ONE') {
        if (!a.oneReason) e.push('Choose why only one parent is signing. If none of the reasons is true, both parents need to sign.');
        if (a.oneReason === 'CUSTODY' && !clean(a.court)) e.push('Enter the court that made the custody order.');
        if (a.oneReason === 'CUSTODY' && !minorDate(a.orderDate)) e.push('Enter the date of the custody order.');
        if (a.oneReason === 'UNAVAILABLE' && clean(a.whyUnavailable).length < 5) e.push('Explain why the other parent isn’t available.');
      }
    } else if (id === 'adult') {
      person('adult', 'the adult');
    } else if (id === 'trip') {
      if (!clean(a.destinations)) e.push('Enter where the child is going.');
      if (!a.abroad) e.push('Answer whether any of the trip is outside the United States.');
      if (!minorDate(a.depart)) e.push('Enter the departure date.');
      if (!minorDate(a.ret)) e.push('Enter the return date.');
      else if (minorDate(a.depart) && a.ret < a.depart) e.push('The return date is before the departure date.');
      else if (a.ret < minorToday()) e.push('The return date has already passed.');
    } else if (id === 'caregiver') {
      if (!a.careSame) e.push('Choose who can get medical care for the child.');
      if (a.careSame === 'no') person('care', 'the caregiver');
      if (!a.hasBackup) e.push('Answer whether to name a backup caregiver.');
      if (a.hasBackup === 'yes') person('backup', 'the backup caregiver');
      var c = key(minorCare(a).name);
      if (c && (c === key(a.name) || (minorTwoSign(a) && c === key(a.p2Name)))) e.push('The caregiver can’t be one of the parents who is signing.');
      if (a.hasBackup === 'yes' && c && c === key(a.backupName)) e.push('The backup caregiver must be a different person from the caregiver.');
    } else if (id === 'powers') {
      if (!a.routine) e.push('Answer whether the caregiver may consent to routine care.');
      if (!a.hasActivities) e.push('Answer whether the caregiver may sign permission forms for activities.');
      if (a.hasActivities === 'yes' && !clean(a.activities)) e.push('List the activities you allow, or answer No.');
      if (a.medicalEnd && a.depart && a.medicalEnd < a.depart) e.push('The medical authority would end before the trip starts. Check the date.');
      else if (a.depart && minorEnd(a) > minorAddDays(a.depart, MINOR_MAX_DAYS)) e.push('The medical authority can last no more than ' + MINOR_MAX_DAYS + ' days. Enter a last day on or before ' + longDate(minorAddDays(a.depart, MINOR_MAX_DAYS)) + '. For a longer trip, sign a new one before it ends.');
    } else if (id === 'signing') {
      if (minorTwoSign(a) && !a.parentsTogether) e.push('Choose whether both parents will sign together or apart.');
      if (med && !minorApart(a) && !a.careTogether) e.push('Answer whether the caregiver will sign at the same time.');
    }
    return e;
  }

  var KINDS = {
    will: { key: 'will', ls: 'grapevine.will.v2', file: 'Last-Will-and-Testament', footer: function (n) { return laPageSign() + 'Last Will and Testament of ' + n; },
      empty: EMPTY_WILL, rows: ROWS_WILL, steps: STEPS_WILL, render: RENDER_WILL, validate: validateWill, buildVars: buildVarsWill },
    pourover: { key: 'pourover', ls: 'grapevine.pourover.v1', file: 'Pour-Over-Will', footer: function (n) { return laPageSign() + 'Pour-Over Will of ' + n; },
      empty: EMPTY_PO, rows: ROWS_PO, steps: STEPS_PO, render: RENDER_PO, validate: validatePO, buildVars: buildVarsPO },
    dpoa: { key: 'dpoa', ls: 'grapevine.dpoa.v1', file: 'Durable-Power-of-Attorney', footer: function (n) { return 'Durable Power of Attorney of ' + n; },
      empty: EMPTY_DP, rows: ROWS_DP, steps: STEPS_DP, render: RENDER_DP, validate: validateDP, buildVars: buildVarsDP },
    dementia: { key: 'dementia', ls: 'grapevine.dementia.v1', file: 'Dementia-Care-Preferences', footer: function (n) { return 'Dementia and Cognitive Decline Care Preferences of ' + n; },
      empty: EMPTY_DEM, rows: ROWS_DEM, steps: STEPS_DEM, render: RENDER_DEM, validate: validateDementia, buildVars: buildVarsDementia },
    hcd: { key: 'hcd', ls: 'grapevine.hcd.v1', file: 'Health-Care-Directive', footer: function (n) { return 'Health Care Directive of ' + n; },
      empty: EMPTY_HCD, rows: ROWS_HCD, steps: STEPS_HCD, render: RENDER_HCD, validate: validateHCD, buildVars: buildVarsHCD },
    hipaa: { key: 'hipaa', ls: 'grapevine.hipaa.v1', file: 'HIPAA-Authorization', footer: function (n) { return 'HIPAA Authorization of ' + n; },
      empty: EMPTY_HIPAA, rows: ROWS_HIPAA, steps: STEPS_HIPAA, render: RENDER_HIPAA, validate: validateHipaa, buildVars: buildVarsHipaa },
    trust: { key: 'trust', ls: 'grapevine.trust.v1', file: 'Revocable-Living-Trust', footer: function (n) { return trustFooter(n); },
      empty: EMPTY_TRUST, rows: ROWS_TRUST, steps: STEPS_TRUST, render: RENDER_TRUST, validate: validateTrust, buildVars: buildVarsTrust },
    trustjoint: { key: 'trustjoint', ls: 'grapevine.trustjoint.v1', file: 'Joint-Revocable-Living-Trust', footer: function (n) { return trustFooter(n); },
      empty: EMPTY_TRUST_JOINT, rows: ROWS_TRUST_JOINT, steps: STEPS_TRUST_JOINT, render: RENDER_TRUST_JOINT, validate: validateTrustJoint, buildVars: buildVarsTrustJoint },
    cert: { key: 'cert', ls: 'grapevine.cert.v1', file: 'Certification-of-Trust', footer: function (n) { return 'Certification of Trust for ' + n; },
      empty: EMPTY_CERT, rows: ROWS_CERT, steps: STEPS_CERT, render: RENDER_CERT, validate: validateCert, buildVars: buildVarsCert },
    affidavit: { key: 'affidavit', ls: 'grapevine.affidavit.v1', file: 'Affidavit-of-Trustee', footer: function (n) { return 'Affidavit of Trustee of ' + n; },
      empty: EMPTY_AFFIDAVIT, rows: ROWS_AFFIDAVIT, steps: STEPS_AFFIDAVIT, render: RENDER_AFFIDAVIT, validate: validateAffidavit, buildVars: buildVarsAffidavit },
    assignment: { key: 'assignment', ls: 'grapevine.assignment.v1', file: 'Assignment-of-Personal-Property-to-Trust', footer: function (n) { return 'General Assignment of Personal Property to ' + n; },
      empty: EMPTY_ASSIGNMENT, rows: ROWS_ASSIGNMENT, steps: STEPS_ASSIGNMENT, render: RENDER_ASSIGNMENT, validate: validateAssignment, buildVars: buildVarsAssignment },
    finalwishes: { key: 'finalwishes', ls: 'grapevine.finalwishes.v1', file: 'Final-Wishes', footer: function (n) { return 'Final Wishes of ' + n; },
      empty: EMPTY_FINALWISHES, rows: ROWS_FINALWISHES, steps: STEPS_FINALWISHES, render: RENDER_FINALWISHES, validate: validateFinalWishes, buildVars: buildVarsFinalWishes },
    schedulea: { key: 'schedulea', ls: 'grapevine.schedulea.v1', file: 'Schedule-A-Trust-Property', footer: function (n) { return 'Schedule A to ' + trustFooter(n); },
      empty: EMPTY_SCHEDA, rows: ROWS_SCHEDA, steps: STEPS_SCHEDA, render: RENDER_SCHEDA, validate: validateScheduleA, buildVars: buildVarsScheduleA },
    contacts: { key: 'contacts', ls: 'grapevine.contacts.v1', file: 'Important-Contacts', footer: function (n) { return 'Important Contacts for ' + n; },
      empty: EMPTY_CONTACTS, rows: ROWS_CONTACTS, steps: STEPS_CONTACTS, render: RENDER_CONTACTS, validate: validateContacts, buildVars: buildVarsContacts },
    petrust: { key: 'petrust', ls: 'grapevine.petrust.v1', file: 'Pet-Trust', footer: function () { return trustFooter(petTrustName(answers)); },
      empty: EMPTY_PETTRUST, rows: ROWS_PETTRUST, steps: STEPS_PETTRUST, render: RENDER_PETTRUST, validate: validatePetTrust, buildVars: buildVarsPetTrust },
    trustamend: { key: 'trustamend', ls: 'grapevine.trustamend.v1', file: 'Trust-Amendment', footer: function () { var v = buildVarsTrustAmend(answers, states); return v.ordinal + ' Amendment to ' + (v.trust_name || 'Trust'); },
      empty: EMPTY_TRUSTAMEND, rows: ROWS_TRUSTAMEND, steps: STEPS_TRUSTAMEND, render: RENDER_TRUSTAMEND, validate: validateTrustAmend, buildVars: buildVarsTrustAmend },
    codicil: { key: 'codicil', ls: 'grapevine.codicil.v1', file: 'Codicil', footer: function (n) { var v = buildVarsCodicil(answers, states); return v.ordinal + ' Codicil to the Last Will and Testament of ' + (v.name || n || ''); },
      empty: EMPTY_CODICIL, rows: ROWS_CODICIL, steps: STEPS_CODICIL, render: RENDER_CODICIL, validate: validateCodicil, buildVars: buildVarsCodicil },
    todd: { key: 'todd', ls: 'grapevine.todd.v1', file: 'Transfer-on-Death-Deed', footer: function (n) { return 'Transfer on Death Deed of ' + n; },
      empty: EMPTY_TODD, rows: ROWS_TODD, steps: STEPS_TODD, render: RENDER_TODD, validate: validateTodd, buildVars: buildVarsTodd },
    minortravel: { key: 'minortravel', ls: 'grapevine.minortravel.v1', file: 'Minor-Travel-Authorization', footer: function () { var c = clean(answers.childName); return (minorMedical(answers) ? 'Minor Travel and Medical Authorization' : 'Consent for a Minor to Travel') + (c ? ' for ' + c : ''); },
      empty: EMPTY_MINOR, rows: {}, steps: STEPS_MINOR, render: RENDER_MINOR, validate: validateMinor, buildVars: buildVarsMinor }
  };
  KIND = KINDS[kindKey];
  buildVars = KIND.buildVars; LS_KEY = KIND.ls + (SPOUSE2 ? '.s2' : '');

  /* BLANK TEMPLATE (?blank=1): the document with nothing filled in, so anyone can see what they are buying
     before they pay. Nothing is loaded or saved. */
  var BLANK = /[?&]blank=1\b/.test(location.search);
  var answers = clone(KIND.empty), stepId = 'start', errors = [], restored = false;
  try {
    var saved = BLANK ? null : JSON.parse(localStorage.getItem(LS_KEY) || 'null');
    if (saved && saved.answers) { answers = Object.assign(clone(KIND.empty), saved.answers); stepId = saved.step || 'start'; restored = stepId !== 'start' || !!answers.state; }
  } catch (e) { /* storage unavailable: carry on without saving */ }
  if (/[?&]review=1\b/.test(location.search) && saved && saved.answers) stepId = 'review';
  var beforeCarry = JSON.parse(JSON.stringify(answers));
  if (BLANK) {
    var qsState = new URLSearchParams(location.search).get('state');
    answers.state = (qsState && states.map[qsState]) ? qsState : (readProfile().state || '');
  } else {
    applyProfile(answers, KIND);
    applyTrustFacts(answers, KIND);
    applyPaper(answers, KIND);
    applyShared(answers, KIND);
  }
  /* "I am 18 or older" and "of my own free will" are confirmed ONCE, on the About you screen, under the names.
     When they're confirmed there (for a joint trust, by both people), no document asks them again: the boxes
     are left off its first screen and counted as ticked. Without an About you answer, the document asks. */
  var ABOUT_OK = (function () {
    if (BLANK) return false;
    var p = readProfile();
    return !!(SPOUSE2 ? p.ageOk2 && p.freeOk2 : kindKey === 'trustjoint' ? p.ageOk && p.freeOk && p.ageOk2 && p.freeOk2 : p.ageOk && p.freeOk);
  })();
  function confirmAbout(a) { if (!ABOUT_OK) return; ['ageOk', 'freeOk', 'capableOk'].forEach(function (k) { if (k in a) a[k] = true; }); }
  confirmAbout(answers);
  /* CARRIED: every answer that was filled in from an earlier document. A screen whose answers are ALL carried
     is skipped (see next() and the start-screen skip below) -- never ask again what was already answered. */
  var CARRIED = {};
  Object.keys(answers).forEach(function (k) { if (JSON.stringify(answers[k]) !== JSON.stringify(beforeCarry[k]) && answers[k] !== '' && answers[k] !== false) CARRIED[k] = 1; });
  Object.keys(CARRY_CONFIRMED).forEach(function (k) { CARRIED[k] = 1; });
  /* Inside a package: a document's first screen (state, 18 or older, own free will) that is already fully
     answered from an earlier document is skipped, with a note and a Change link -- so a Complete package
     doesn't ask where you live eleven times. A pour-over will inside Complete comes after the trust, so its
     "I have created my trust" box is ticked for them. */
  var startSkip = null;
  /* A couple's joint trust always belongs to a couple's package. If the package was started as one person's
     (for example, "Just me" was still selected on the Pricing page) but the joint trust is being written, the
     package is switched to the couple's version here -- the same as clicking "Write the joint version
     instead" -- keeping every document already finished. Otherwise the joint trust wasn't part of the
     package and its review screen offered only payment, with no way on to the next document. */
  /* No package saved in this browser, but a package that includes this document was bought here: the package
     is rebuilt from that purchase (answered documents count as done), so this document's review screen leads on
     to the next document instead of stopping at Download and Print. A joint trust, or a second spouse's copy,
     means a couple's package. */
  (function () {
    if (BLANK || /[?&]export=1\b/.test(location.search) || !window.GVFlow || !window.GVPay || window.GVFlow.current()) return;
    var flows = window.GVFlow.plans || {}, bought = window.GVPay.paidPlans();
    var plan = ['complete', 'essentials', 'will', 'health', 'trustpaper'].filter(function (p) {
      return bought.indexOf(p) > -1 && (flows[p] || []).some(function (k) { return k === kindKey || (k === 'trust' && kindKey === 'trustjoint'); });
    })[0];
    if (plan) window.GVFlow.rebuild(plan, kindKey === 'trustjoint' || SPOUSE2 ? 'couple' : '');
  })();
  (function () {
    var fl = window.GVFlow && window.GVFlow.current();
    if (kindKey !== 'trustjoint' || BLANK || /[?&]export=1\b/.test(location.search) || !fl || fl.plan !== 'complete') return;
    if (fl.docs.indexOf('trustjoint') === -1 && fl.docs.indexOf('trust') > -1) window.GVFlow.useTrust('trustjoint');
  })();
  (function () {
    var fl = window.GVFlow && window.GVFlow.current();
    if (!fl || window.top !== window || /[?&]export=1\b/.test(location.search)) return;
    if (BLANK || readProfile().aboutDone || (window.GVFlow.needsAbout && !window.GVFlow.needsAbout(fl))) return;
    var here = location.pathname.split('/').pop() + location.search;
    location.replace(window.GVUrl('about-you.html') + '?next=' + encodeURIComponent(here.replace(/^\//, '')));
  })();
  (function () {
    var fl = window.GVFlow && window.GVFlow.current();
    if (!fl || restored) return;
    if (KIND.key === 'pourover' && fl.plan === 'complete') answers.trustOk = true;
    if (stepId !== 'start' || !answers.state) return;
    try { if (validateStep('start').length) return; } catch (e) { return; }
    var vis = visibleSteps(answers);
    if (vis.length < 2 || vis[0].id !== 'start') return;
    var j = 1, labels = [vis[0].label];
    while (j < vis.length - 1 && stepAllCarried(vis[j].id)) { labels.push(vis[j].label); j++; }
    stepId = vis[j].id;
    startSkip = { id: 'start', landing: stepId, text: 'We filled in ' + labels.join(', ') + ' from your earlier answers.' };
  })();
  /* 30 QUIET DAYS (js/flow.js GVQuiet): '' or, until they choose or simply carry on, 'doc' or 'pkg' */
  var quiet = '', quietWas = '', quietArmed = false;
  (function () {
    if (BLANK || window.top !== window || /[?&]export=1\b/.test(location.search) || !window.GVQuiet) return;
    var fl = window.GVFlow && window.GVFlow.current();
    if (fl && fl.plan !== 'doc' && fl.docs.indexOf(docId) > -1) {
      if (fl.docs.some(function (id) { return fl.done.indexOf(id) === -1; }) && window.GVQuiet.since(fl.docs)) quiet = 'pkg';
    } else if (saved && saved.answers && saved.step && saved.step !== 'start' && saved.step !== 'review' && window.GVQuiet.since([docId])) quiet = 'doc';
  })();
  function quietBox() {
    var what = quiet === 'pkg' ? 'documents are' : (window.GVFlow ? window.GVFlow.baseLabel(kindKey) : 'document') + ' is';
    return '<div class="restored quiet-ask" role="status"><p><strong>Pick up where you left off, or start over?</strong> It\u2019s been more than 30 days. Your ' + esc(what) + ' still saved in this browser.</p>' +
      '<div class="quiet-btns"><button type="button" class="btn btn-primary btn-sm" data-quiet-keep>Pick up where I left off</button>' +
      '<button type="button" class="btn btn-secondary btn-sm" data-quiet-reset>Start over</button></div></div>';
  }
  /* opening a document restarts its 30 days. Once the question is showing, only an answer, a new screen or a choice does */
  function worked() {
    if (window.top !== window || /[?&]export=1\b/.test(location.search) || !window.GVQuiet) return;
    var now = JSON.stringify([stepId, answers]);
    if (quiet) { if (!quietWas) quietWas = now; if (quietWas === now) return; quiet = ''; }
    window.GVQuiet.touch(docId);
  }
  /* WHO IT'S FOR (22 Dec 2026, Greg): a will or living trust started on its own asks "just me, or me and my spouse or
     partner" on its first screen, with each price, because people coming from the home page never see the pricing
     page's choice. Packages take it from the pricing page. For a will, a couple gets two wills (js/flow.js); for a
     trust, a couple goes to the joint trust's own page. */
  function asksWho() {
    if (BLANK || SPOUSE2 || window.top !== window || /[?&]export=1\b/.test(location.search) || paidUp()) return false;
    if (kindKey !== 'will' && kindKey !== 'trust' && kindKey !== 'trustjoint') return false;
    var fl = window.GVFlow && window.GVFlow.current();
    return !(fl && fl.docs.indexOf(docId) > -1) || fl.plan === 'will';
  }
  function whoHousehold(hh) {
    var fl = window.GVFlow && window.GVFlow.current(), mine = fl && fl.docs.indexOf(docId) > -1;
    try { sessionStorage.setItem('gv.household', hh); } catch (e) { /* ignore */ }
    if (kindKey === 'will' && window.GVFlow && (mine ? !!fl.couple !== (hh === 'couple') : hh === 'couple')) window.GVFlow.rebuild('will', hh);
  }
  function chooseWho(hh) {
    whoHousehold(hh);
    if (kindKey === 'will' || (hh === 'couple') === (kindKey === 'trustjoint')) return false;
    /* the other kind of trust: this page forgets the choice, and the other page starts with it picked */
    answers.forWho = ''; save();
    location.href = window.GVUrl(hh === 'couple' ? 'trust-joint.html' : 'trust.html') + '?household=' + hh;
    return true;
  }
  (function () {
    if (!asksWho()) return;
    var q = new URLSearchParams(location.search).get('household'), fl = window.GVFlow && window.GVFlow.current();
    var couple = !!(fl && fl.docs.indexOf(docId) > -1 && fl.couple);
    if (kindKey === 'trustjoint') answers.forWho = 'couple';
    else if (q === 'single' || (q === 'couple' && kindKey === 'will')) answers.forWho = q;
    /* already past the first screen before this question existed, or a couple's will already under way */
    else if (!answers.forWho && (couple || stepId !== 'start')) answers.forWho = couple ? 'couple' : 'single';
    if (answers.forWho) whoHousehold(answers.forWho);
  })();
  function whoField() {
    var GV = window.GV_PLANS, plan = kindKey === 'will' ? 'will' : 'trustdoc';
    function price(hh) { return GV ? ' \u00b7 ' + GV.money(GV.priceFor(plan, hh)) : ''; }
    return field('Who is this for?', pills('forWho', [['single', 'Just me' + price('single')], ['couple', 'Me and my spouse or partner' + price('couple')]], true),
      kindKey === 'will' ? 'For the two of you, each person gets their own will.' : 'For the two of you, this makes one joint trust together.');
  }
  /* THE PRICE, FROM THE FIRST SCREEN (22 Dec 2026, Greg): one line under the progress bar on every question screen */
  function priceLine(f) {
    var GV = window.GV_PLANS;
    if (BLANK || !GV || !GV.priceHtml || paidUp()) return '';
    var mine = f && f.docs.indexOf(docId) > -1 ? f : null, o = payOffer(mine);
    if (!o.price || o.beta) return '';
    var plan = mine ? mine.plan : (window.GVPay ? window.GVPay.planForDoc(kindKey) : 'essentials'), one = plan === 'doc';
    var hh = one && (GV.trustSide || []).indexOf(kindKey) > -1 ? 'single' : householdNow(mine);
    var regular = one ? GV.docRegular(kindKey, hh) : GV.regularFor(plan, hh), open = asksWho() && !answers.forWho;
    return '<p class="price-line"><strong>' + esc(mine && !one ? pkgTitle(mine) : window.GVFlow.baseLabel(kindKey)) + ': ' + (open ? 'from ' : '') + GV.priceHtml(o.price, regular) + '</strong> one-time' +
      (one || open ? '' : hh === 'couple' ? ', for the two of you' : ', for one person') + '. Pay only when you download.' + (stepId === 'start' ? ' Your answers stay in this browser.' : '') + '</p>';
  }
  function save() {
    if (BLANK) return;
    if ((KIND.key === 'trust' || KIND.key === 'trustjoint') && answers.county && !answers.signingCounty) answers.signingCounty = answers.county;
    syncSignCounty(answers);
    autoTrustName(answers, KIND);
    try { localStorage.setItem(LS_KEY, JSON.stringify({ answers: answers, step: stepId })); } catch (e) { /* ignore */ }
    worked();
    saveLastDoc();
    saveProfile(answers, KIND);
    saveTrustFacts(answers, KIND);
    savePaper(answers, KIND);
    saveShared(answers, KIND);
  }

  /* "Welcome back" also says how to leave and come back again (30 Dec 2026, Greg). The emailed link is mentioned only
     to someone who asked for one for this document (js/save-later.js). */
  function welcomeBack() {
    var s = {}, doc = kindKey === 'will' ? 'will' : /^trust(joint)?$/.test(kindKey) ? 'trust' : '';
    try { s = JSON.parse(localStorage.getItem('grapevine.savelater.v1') || '{}') || {}; } catch (e) { /* ignore */ }
    var emailed = doc && (s.sent === doc || (s.ids || {})[doc]);
    return '<p class="restored">Welcome back. We restored your answers from this browser. They save as you go, so you can close this page anytime. To return, use this same browser and ' +
      (emailed ? 'click the link we emailed you, or ' : '') + 'choose <a href="' + esc(window.GVUrl ? window.GVUrl('my-documents.html') : 'my-documents.html') + '">My documents</a> in the menu.</p>';
  }

  /* ---------- show the current step ---------- */
  function draw(focusSel) {
    /* a closed state can't get past the first screen by any route (a link to a later screen, a saved document,
       a state carried over from "About you"): the first screen, with its notice, is the only screen shown */
    if (!BLANK && stepId !== 'start' && closedState()) { stepId = 'start'; errors = []; startSkip = null; }
    if (kindKey === 'dpoa') {
      var gov = dpGov(answers);
      if (gov && !DP_CACHE[gov] && !DP_FAIL[gov] && !DP_PENDING[gov]) dpLoad(gov, function () { draw(focusSel); });
    }
    if (kindKey === 'hcd') {
      if (answers.state && !HCD_CACHE[answers.state] && !HCD_FAIL[answers.state] && !HCD_PENDING[answers.state]) hcdLoad(answers.state, function () { draw(focusSel); });
    }
    if (kindKey === 'hipaa') {
      if (answers.state && !HIPAA_CACHE[answers.state] && !HIPAA_FAIL[answers.state] && !HIPAA_PENDING[answers.state]) hipaaLoad(answers.state, function () { draw(focusSel); });
    }
    if (BLANK) { if (layout) layout.setAttribute('data-step', 'blank'); progEl.innerHTML = ''; stepEl.innerHTML = blankPanel(); renderDoc(); return; }
    /* QUESTIONS FULL WIDTH (8 Dec 2026, Greg): the live document shows only on the last screen (review), where the
       person reads all of it before paying. Every other screen is the question alone, with a small link to the
       blank template at the bottom (css/will.css [data-step="q"]). */
    if (layout) layout.setAttribute('data-step', stepId === 'review' ? 'review' : 'q');
    var flow = window.GVFlow && window.GVFlow.current();
    var inFlow = !!(flow && flow.docs.indexOf(docId) > -1 && !(flow.plan === 'doc' && flow.docs.length === 1));
    var flowIdx = inFlow ? flow.docs.indexOf(docId) : -1;
    var isLastInFlow = inFlow && flowIdx === flow.docs.length - 1;
    var nextKind = inFlow && !isLastInFlow ? flow.docs[flowIdx + 1] : null;

    var vis = visibleSteps(answers);
    if (!vis.some(function (s) { return s.id === stepId; })) stepId = vis[0].id;
    var idx = vis.map(function (s) { return s.id; }).indexOf(stepId);
    var pct = Math.round((idx / (vis.length - 1)) * 100);
    if (inFlow) paintPkgHero(flow, flowIdx);
    progEl.innerHTML = (inFlow ? renderPkgTrack(flow, flowIdx) : '') +
      '<div class="p-top"><span>' + esc(vis[idx].label) + '</span><span>' + (inFlow ? 'This document: step ' : 'Step ') + (idx + 1) + ' of ' + vis.length + '</span></div>' +
      '<div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + Math.max(pct, 6) + '%"></i></div>' + (stepId === 'review' ? '' : priceLine(flow));
    var err = errors.length ? '<div class="errs" role="alert"><strong>Almost there.</strong><ul>' + errors.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>' : '';
    var note = (restored && stepId !== 'start') ? welcomeBack() : '';
    if (startSkip) {
      note = '<p class="restored">' + esc(startSkip.text) + ' <button type="button" class="link" data-goto="start">Change</button></p>';
      /* kept until the person moves to another step: some documents redraw once their state's file loads */
    } else if (skipNote) {
      note = '<p class="restored">We filled in ' + esc(skipNote.labels.join(', ')) + ' from your earlier answers. <button type="button" class="link" data-goto="' + esc(skipNote.id) + '">Change</button></p>';
      skipNote = null;
    }
    if (quiet && quietWas && JSON.parse(quietWas)[0] !== stepId) quiet = '';
    if (quiet) note = quietBox() + (startSkip ? note : '');
    var st = states.map[answers.state];
    var unsupported = stepId === 'start' && st && !st.supported && errors.indexOf(st.note) === -1 ? '<div class="errs"><p>' + esc(st.note || 'We can\u2019t offer a will in this state yet.') + '</p></div>' : '';
    var nav = stepId === 'review' ? '<div class="nav-row"><button type="button" class="btn btn-secondary" data-back>Back</button></div>' :
      '<div class="nav-row">' + (idx > 0 ? '<button type="button" class="btn btn-secondary" data-back>Back</button>' : '<span></span>') +
      '<button type="button" class="btn btn-primary" data-next>Continue <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></button></div>';
    var backToSum = '';
    if (inFlow && flow.plan !== 'doc') {
      var seenSum = false;
      try { seenSum = /[?&]review=1\b/.test(location.search) || sessionStorage.getItem('gv.fromSummary') === '1'; } catch (e) { seenSum = /[?&]review=1\b/.test(location.search); }
      if (seenSum) backToSum = '<p class="back-to-sum"><a href="' + esc(window.GVUrl('package.html')) + '">&larr; Back to your package summary</a></p>';
      /* and at the very top of the page, above the package heading, so it's seen without scrolling */
      var heroEl = document.querySelector('.will-hero .container') || document.querySelector('.will-hero');
      if (seenSum && heroEl && !heroEl.querySelector('.back-to-sum')) {
        var top = document.createElement('div'); top.className = 'back-to-sum';
        top.innerHTML = '<a href="' + esc(window.GVUrl('package.html')) + '">&larr; Back to your package summary</a>' +
          (paidUp() ? '<button type="button" class="btn btn-primary btn-sm" data-top-pdf>Download this document (PDF)</button><span class="pkg-status" id="pkg-status" role="status"></span>' : '');
        heroEl.insertBefore(top, heroEl.firstChild);
        /* these sit above the app, so they get their own clicks */
        var tp = top.querySelector('[data-top-pdf]'), tr = top.querySelector('[data-top-print]');
        if (tp) tp.addEventListener('click', function () { caGate(function () { runExport('pdf'); }); });
        if (tr) tr.addEventListener('click', function () { caGate(function () { printViaPdf(); }); });
      }
    }
    stepEl.innerHTML = backToSum + note + err + (SPOUSE2 && (stepId === 'start' || (startSkip && stepId === startSkip.landing)) ? mirrorBox() : '') + unsupported + KIND.render[stepId]() + nav +
      (stepId === 'review' ? '' : '<p class="tpl-link">Curious what the finished document looks like? <a href="' + esc(blankHref()) + '" target="_blank" rel="noopener">See the blank template</a></p>');
    if (stepId === 'start' && asksWho()) {
      var whoAt = stepEl.querySelector('select[data-k="state"]');
      if (whoAt) whoAt.closest('.f').insertAdjacentHTML('afterend', whoField());
    }
    /* tell js/save-later.js which screen is showing (the screen's id and this document's kind only, never answers) */
    try { window.GV_STEP = { kind: kindKey, step: stepId, blank: BLANK }; document.dispatchEvent(new CustomEvent('gv:step', { detail: window.GV_STEP })); } catch (e) { /* old browser */ }
    /* the county list depends on the state, so a screen that asks the county shows the state right above it,
       even when the state was answered on an earlier screen or carried over (8 Dec 2026, Greg) */
    var cSel = stepEl.querySelector('select[data-k="county"]');
    if (cSel && kindKey !== 'todd' && !stepEl.querySelector('select[data-k="state"]')) {
      var cF = cSel.closest('.f');
      if (cF) cF.insertAdjacentHTML('beforebegin', field('State where you live', '<select class="input" data-k="state" autocomplete="off" data-rerender><option value="">Choose your state</option>' +
        states.list.map(function (s) {
          return '<option value="' + esc(s.name) + '"' + (answers.state === s.name ? ' selected' : '') + (s.supported || s.closed ? '' : ' disabled') + '>' + esc(s.name) + (s.supported || s.closed ? '' : ' (not available yet)') + '</option>';
        }).join('') + '</select>'));
    }
    /* key words in this screen's questions get a tap-to-see definition (js/glossary.js) */
    if (window.GVGlossary) { window.GVGlossary.close(); window.GVGlossary.decorate(stepEl); }
    /* HARD STOP for a closed state (23 Oct 2026, Greg): the first screen shows only the state question and the one-sentence
       notice -- no other questions, no "Almost there" list, and no Continue button. Choosing another state brings them back. */
    if (stepId === 'start' && closedState()) {
      var offNote = closedState().note;
      stepEl.querySelectorAll('.errs').forEach(function (el) { if (el.textContent.trim() !== offNote) el.remove(); });
      if (!stepEl.querySelector('.errs')) stepEl.insertAdjacentHTML('afterbegin', '<div class="errs" role="alert"><p>' + esc(offNote) + '</p></div>');
      stepEl.querySelectorAll('.nav-row, .q-sub').forEach(function (el) { el.remove(); });
      stepEl.querySelectorAll('.f, .checks, label.check, .check, .mirror, .restored').forEach(function (el) { if (!el.querySelector('select[data-k="state"]')) { el.hidden = true; el.style.display = 'none'; } });
      var stF = stepEl.querySelector('select[data-k="state"]'), box = stepEl.querySelector('.errs');
      if (stF && box) { var fld = stF.closest('.f') || stF; fld.insertAdjacentElement('afterend', box); }
    }
    /* the last screen says exactly what's still missing, with a link to each screen (22 Oct 2026) */
    if (stepId === 'review' && !BLANK) {
      var miss = missingSteps();
      if (miss.length) stepEl.insertAdjacentHTML('afterbegin', '<div class="errs" role="alert"><strong>' + (miss.length === 1 ? 'One screen still needs an answer' : miss.length + ' screens still need answers') + '</strong>' +
        '<ul>' + miss.map(function (s) { return '<li><button type="button" class="link" data-goto="' + esc(s.id) + '">' + esc(s.label || s.id) + '</button>: ' + esc(validateStep(s.id)[0] || '') + '</li>'; }).join('') + '</ul></div>');
    }
    if (stepId === 'review' && flow && flow.docs.indexOf(docId) > -1 && !missingSteps().length) window.GVFlow.markDone(docId);
    /* everything answered: the emailed reminders now say it's ready to download (js/flow.js) */
    if (stepId === 'review' && !BLANK && window.GVReminders && !missingSteps().length) window.GVReminders.check(kindKey);
    if (stepId === 'review') {
      if (inFlow) {
        if (isLastInFlow) {
          /* the last document: next stop is the package summary, where everything can be reviewed before
             paying and downloading */
          var actionsL = stepEl.querySelector('.actions');
          if (actionsL) {
            var sumHtml = renderPkgSummaryLink(flow);
            if (!paidUp()) actionsL.outerHTML = sumHtml; else actionsL.insertAdjacentHTML('afterend', sumHtml);
            var contL = stepEl.querySelector('.pkg-continue'), instrL = stepEl.querySelector('.instr');
            if (contL && instrL) instrL.parentNode.insertBefore(contL, instrL.nextSibling);
          }
        } else if (nextKind) {
          /* Not the last document: ALWAYS point to the next one. Not paid yet -> the download buttons are
             replaced by the Continue button (downloading unlocks for the whole package at the end). Already
             paid (e.g. bought the plan earlier) -> keep this document's download buttons AND show Continue. */
          var actionsEl2 = stepEl.querySelector('.actions');
          if (actionsEl2) {
            if (!paidUp()) actionsEl2.outerHTML = renderPkgContinue(nextKind);
            else actionsEl2.insertAdjacentHTML('afterend', renderPkgContinue(nextKind));
            /* the Continue button goes BELOW the "How to sign" instructions, so nobody skips past them */
            var cont = stepEl.querySelector('.pkg-continue'), instrEl = stepEl.querySelector('.instr');
            if (cont && instrEl) instrEl.parentNode.insertBefore(cont, instrEl.nextSibling);
            /* and a short "Next" line near the top, so the next document is easy to see without scrolling */
            var sumEl = stepEl.querySelector('.sum');
            if (sumEl) {
              var nx = document.createElement('p');
              nx.className = 'pkg-next-top';
              nx.innerHTML = 'Next in your package: <a href="' + esc(pageUrl(nextKind)) + '">' + esc(window.GVFlow.labelFor(nextKind)) + ' &rarr;</a> <span>(how to sign every document is on your package summary)</span>';
              sumEl.parentNode.insertBefore(nx, sumEl);
            }
          }
        }
      } else {
        addPaywallBanner();
      }
      if (inFlow) {
        packageSigning();
        /* inside a package, nothing is printed or signed document by document: one plain line says what happens */
        var sub = stepEl.querySelector('.q-sub');
        if (sub) sub.textContent = paidUp() ? 'Read it over. Download it below, or get every document at once from your package summary.'
          : 'Read it over. When your package is finished, you\u2019ll pay once, then download everything.';
      }
      signingHelp();
      deedReferral();
      reviewBeforePay();
      /* next to the Download button on every document's last screen (28 Oct 2026, Greg) */
      var dlBtn = stepEl.querySelector('[data-pdf]'), dlRow = dlBtn && dlBtn.closest('.actions');
      if (dlRow && !stepEl.querySelector('.buy-disclaimer')) dlRow.insertAdjacentHTML('afterend', '<p class="buy-disclaimer"><strong>Tovakin is not a law firm.</strong> This document is not a substitute for the advice of an attorney.</p>');
      /* PRINT AND MAIL (5 Dec 2026, Greg): a single paid document gets "We print it and mail it" under Download;
         inside a package it lives on the package summary instead (js/mailorder.js) */
      /* EMAIL ME A LINK (27 Dec 2026, Greg): a single paid document (js/email-docs.js) */
      if (dlRow && !inFlow && paidUp() && !closedState() && window.GVEmailDocs) window.GVEmailDocs.add(stepEl.querySelector('.buy-disclaimer') || dlRow, kindKey, function () { return window.GVExport.pdf(docBlocks(), exportOptions()); }, caGate);
      if (dlRow && !inFlow && paidUp() && !closedState()) withMail(function () {
        if (!window.GVMail.on() || stepEl.querySelector('[data-mail-box]')) return;
        var after = stepEl.querySelector('.buy-disclaimer') || dlRow;
        after.insertAdjacentHTML('afterend', window.GVMail.box());
        window.GVMail.wire(stepEl, function () { return window.GVExport.pdf(docBlocks(), exportOptions()); }, caGate);
      });
    }
    if (focusSel) { var f = stepEl.querySelector(focusSel); if (f) f.focus(); }
    renderDoc(); save();
  }

  /* ---------- "mirror image": the second person's copy of a document can start as a copy of the first
     person's, with the two people swapped -- wherever the first person named the second person
     (as agent, executor, trustee...), the copy names the first person instead. Anyone else (children,
     a sister as backup agent) stays exactly as entered. Date of birth, phone, and the "I am an adult /
     signing freely" confirmations are cleared so the second person answers those for themselves. ---------- */
  var mirrorOpen = false;
  function firstPersonAnswers() {
    try { var sv = JSON.parse(localStorage.getItem(KIND.ls) || 'null'); return sv && sv.answers && clean(sv.answers.name) ? sv.answers : null; } catch (e) { return null; }
  }
  /* Two spellings count as the same person when the first and last names match, ignoring capitals,
     punctuation, and middle names or initials -- "Jane Sample", "jane q. sample" and "Jane Q. Sample" are
     one person, but "Alice Sample" is not. A first name typed alone matches that first name. */
  function nameTokens(x) {
    return String(x || '').toLowerCase().replace(/[^a-z0-9\s'-]/g, ' ').split(/\s+/).filter(Boolean);
  }
  function sameName(a, b) {
    var x = nameTokens(a), y = nameTokens(b);
    if (!x.length || !y.length) return false;
    /* a first name alone ("Angela") counts as the spouse or partner whose first name it is ("Angela B. Sample") --
       in a couple's documents that is who a lone first name means */
    if (x.length === 1 || y.length === 1) return x[0] === y[0];
    /* drop single-letter middle initials, then compare first and last */
    var xi = x.filter(function (t, i) { return t.length > 1 || i === 0 || i === x.length - 1; });
    var yi = y.filter(function (t, i) { return t.length > 1 || i === 0 || i === y.length - 1; });
    return xi[0] === yi[0] && xi[xi.length - 1] === yi[yi.length - 1];
  }
  function swapNames(v, n1, n2) {
    if (typeof v === 'string') {
      if (sameName(v, n2)) return n1;
      if (sameName(v, n1)) return n2;
      return v;
    }
    if (Array.isArray(v)) return v.map(function (x) { return swapNames(x, n1, n2); });
    if (v && typeof v === 'object') { var o = {}; Object.keys(v).forEach(function (k) { o[k] = swapNames(v[k], n1, n2); }); return o; }
    return v;
  }
  function mirrorBox() {
    if (answers._mirroredFrom) {
      return '<div class="mirror-box mirror-done"><p><strong>Mirrored from ' + esc(answers._mirroredFrom) + '\u2019s document.</strong> Everything is filled in with the two of you swapped. Step through and change anything that should be different.</p></div>';
    }
    var first = firstPersonAnswers();
    if (!first) {
      return '<div class="mirror-box"><p><strong>Want this to mirror the first person\u2019s document?</strong> Answer the first person\u2019s ' + esc(KIND.file.replace(/-/g, ' ')) + ' first (it comes right before this one), then come back here.</p></div>';
    }
    var n1 = clean(first.name);
    /* the second person's name, worked out for the user: what's already known about them (typed earlier, or
       named as spouse), else the person the first document names as its main agent or representative --
       shown as a guess to confirm, since that person is usually, but not always, the spouse */
    function notFirst(x) { x = clean(x); return x && !sameName(x, n1) ? x : ''; }
    var known = notFirst(answers.name) || notFirst(readProfile().name2) || notFirst(first.spouse) || notFirst(first.otherTrustmaker);
    var fromAgent = notFirst(first.agent) || notFirst(first.agentName) || notFirst(first.executor);
    var guess = known || fromAgent;
    var guessNote = !guess ? '' : (known
      ? '<p class="hint">We filled this in from your earlier answers. Change it if it isn’t right.</p>'
      : '<p class="hint">We guessed this from who ' + esc(n1) + ' named as their agent. Change it if that person isn’t the spouse or partner.</p>');
    return '<div class="mirror-box">' +
      '<label class="mirror-check"><input type="checkbox" id="mirror-on"' + (mirrorOpen ? ' checked' : '') + '> <span><strong>Mirror image of ' + esc(n1) + '\u2019s document</strong><br>' +
      'Copy ' + esc(n1) + '\u2019s answers and flip the roles, so whoever ' + esc(n1) + ' named as agent or executor is swapped with the other spouse or partner.</span></label>' +
      '<div class="mirror-panel" id="mirror-panel"' + (mirrorOpen ? '' : ' hidden') + '>' +
      '<label class="mirror-name" for="mirror-name">This copy is for (full legal name, exactly as ' + esc(n1) + ' typed it in their document)</label>' +
      '<input class="input" type="text" id="mirror-name" value="' + val(guess) + '" autocomplete="off">' +
      guessNote +
      '<button type="button" class="btn btn-secondary" data-mirror-apply>Copy and flip</button></div></div>';
  }
  function applyMirror() {
    var first = firstPersonAnswers(), input = document.getElementById('mirror-name');
    var n2 = input ? clean(input.value) : '';
    if (!first || n2.length < 2) { errors = ['Type the name this copy is for, then choose Copy and flip.']; mirrorOpen = true; draw(); return; }
    var n1 = clean(first.name);
    var src = swapNames(clone(first), n1, n2);
    src.name = n2;
    if ('spouse' in src && !clean(src.spouse)) src.spouse = n1;
    ['dob', 'phone'].forEach(function (k) { if (k in src) src[k] = ''; });
    ['ageOk', 'freeOk', 'trustOk'].forEach(function (k) { if (k in src) src[k] = false; });
    answers = Object.assign(clone(KIND.empty), src);
    confirmAbout(answers);
    answers._mirroredFrom = n1;
    errors = []; mirrorOpen = false;
    go('start', { quiet: true });
  }

  /* ---------- payment: downloading and printing unlock when the visitor has paid (see js/checkout.js
     and js/entitlements.js). The document itself previews for free at every step, including this one. */
  function paidUp() { return !window.GVPay || window.GVPay.hasPaid(kindKey); }
  /* single or couple for pricing: the package says so; a joint trust or a second spouse's document always
     means a couple; otherwise what was chosen on the pricing page */
  function householdNow(f) {
    if (f && f.docs && f.docs.indexOf(docId) > -1) return f.couple ? 'couple' : 'single';
    if (kindKey === 'trustjoint' || SPOUSE2) return 'couple';
    if (kindKey === 'trust') return 'single';   /* one person's own trust, whatever was picked on the pricing page */
    try { return sessionStorage.getItem('gv.household') === 'couple' ? 'couple' : 'single'; } catch (e) { return 'single'; }
  }
  function checkoutHref() {
    var f = window.GVFlow && window.GVFlow.current();
    var plan = (f && f.docs.indexOf(docId) > -1) ? f.plan : (window.GVPay ? window.GVPay.planForDoc(kindKey) : 'essentials');
    /* "return" must stay this document's plain filename (not GVUrl-resolved) -- checkout.js looks
       it up by that exact filename in its own RETURN_LABELS/RETURN_DOC tables and only resolves it
       to a real link at the point it's rendered. GVFlow.pageFor always returns the plain filename
       here since GVUrl is applied by callers, not inside pageFor itself. location.pathname would
       give the artifact's own address on a preview, not this document's filename -- pageFor is the
       correct source either way. */
    var backTo = window.GVFlow ? window.GVFlow.pageFor(kindKey) : (kindKey + '.html');
    var hh = householdNow(f);
    if (plan === 'doc' && window.GV_PLANS && (window.GV_PLANS.trustSide || []).indexOf(kindKey) > -1) hh = 'single';
    return window.GVUrl('checkout.html') + '?plan=' + plan + '&household=' + hh + '&return=' + encodeURIComponent(backTo);
  }

  /* ---------- package flow: Essentials/Complete answer every document back to back (js/flow.js
     tracks which plan and which documents; this just draws it). ---------- */
  function pageUrl(id) {
    var p = window.GVFlow.pageFor(id), q = '', i = p.indexOf('?');
    if (i > -1) { q = p.slice(i); p = p.slice(0, i); }
    return window.GVUrl(p) + q;
  }
  /* Inside a package, the page's own heading ("Let's write your pour-over will", "Don't have a trust yet?
     write a regular will instead") would contradict what the person is doing, so it's replaced with
     package wording and the alternative-document links are hidden. */
  function paintPkgHero(f, idx) {
    var hero = document.querySelector('.will-hero'); if (!hero || f.plan === 'doc') return;
    var over = hero.querySelector('.overline'), h1 = hero.querySelector('h1'), lead = hero.querySelector('.lead'), sw = hero.querySelector('.kind-switch');
    var part = pkgParts(f).filter(function (p) { return p.ids.indexOf(idx) > -1; })[0];
    if (over) over.textContent = (part && Object.keys(part.bases).length > 1 ? part.label + ' \u00b7 ' : '') + window.GVFlow.labelFor(docId);
    var finished = stepId === 'review' && idx === f.docs.length - 1;
    if (finished) {
      if (over) over.textContent = 'All ' + f.docs.length + ' documents answered';
      if (h1) h1.textContent = f.plan === 'doc' ? 'Your documents are ready' : 'Your ' + pkgTitle(f) + ' is ready';
      if (lead) lead.textContent = 'Every document is answered. Review them all on the next page, change anything you like, then ' + (paidUp() ? 'download them.' : 'pay once and download them all.');
      if (sw) sw.hidden = true;
      return;
    }
    if (h1) h1.textContent = 'Let\u2019s write your ' + (f.plan === 'will' ? 'will' : pkgTitle(f));
    if (lead) lead.textContent = 'You\u2019ll answer a few plain questions for each document, one after another, and read each one in full before you pay. Names and details you\u2019ve already given carry over, so you only type them once. Your answers stay in this browser.';
    if (sw) sw.hidden = true;
  }
  /* "Will package", "Trust package"; the will on its own is just "Last Will", so it isn't mistaken for the Will Package */
  function pkgTitle(f) { return pkgName(f) + (f.plan === 'will' ? '' : ' package'); }
  function pkgName(f) {
    var short = { will: 'Last Will', essentials: 'Will', health: 'Powers of Attorney and Health Care', trustpaper: 'Trust Paperwork', trustonly: 'Trust', trustdoc: 'Living Trust', doc: 'Document' };
    return short[f.plan] || (f.plan.charAt(0).toUpperCase() + f.plan.slice(1));
  }
  /* PACKAGE PARTS (Greg, 28 Nov 2026): a package's track shows a few parts, not every document ("listing all of
     the documents is daunting"). Documents next to each other in the same part become one chip; a couple's two
     copies of a personal document fall in the same part. A single document bought on its own keeps the list. */
  var PKG_PARTS = { trust: 'trust', trustjoint: 'trust', schedulea: 'trust', cert: 'trust', affidavit: 'trust', assignment: 'trust',
    pourover: 'pourover', will: 'will', dpoa: 'dpoa', hcd: 'health', dementia: 'health', hipaa: 'health', finalwishes: 'health', contacts: 'health' };
  function pkgParts(f) {
    var parts = [];
    f.docs.forEach(function (k, i) {
      var b = window.GVFlow.baseOf(k), g = PKG_PARTS[b] || k, last = parts[parts.length - 1];
      if (last && last.g === g) { last.ids.push(i); last.bases[b] = 1; } else { var bs = {}; bs[b] = 1; parts.push({ g: g, ids: [i], bases: bs }); }
    });
    parts.forEach(function (p) {
      /* Final Wishes and Important Contacts are part of Health Care Documents (Greg, 28 Nov 2026); a package
         with only those two (the Will package's Important Contacts) names them as they are */
      var careDocs = p.bases.hcd || p.bases.dementia || p.bases.hipaa;
      p.label = (p.g === 'health' && careDocs ? 'Health Care Documents' : { trust: 'Living Trust Documents', pourover: 'Pour-Over Will', will: 'Will', dpoa: 'Power of Attorney' }[p.g]) ||
        (p.g === 'health' ? (p.bases.finalwishes && p.bases.contacts ? 'Final Wishes and Contacts' : (p.bases.finalwishes ? 'Final Wishes' : 'Important Contacts')) : window.GVFlow.baseLabel(f.docs[p.ids[0]]));
    });
    return parts;
  }
  function renderPkgTrack(f, idx) {
    if (f.plan !== 'doc') {
      var parts = pkgParts(f), cur = 0;
      var isDoneAt = function (i) { return (f.done || []).indexOf(f.docs[i]) > -1 || i < idx; };
      var chips = parts.map(function (p, n) {
        var here = p.ids.indexOf(idx) > -1, allDone = p.ids.every(isDoneAt);
        if (here) cur = n;
        var cls = here ? 'pkg-current' : (allDone ? 'pkg-done' : 'pkg-upcoming');
        /* the chip opens the part's first unanswered document (or its first, when all are answered) */
        var to = p.ids.filter(function (i) { return !isDoneAt(i); })[0]; if (to === undefined) to = p.ids[0];
        var count = here && p.ids.length > 1 ? ' · ' + (p.ids.indexOf(idx) + 1) + ' of ' + p.ids.length : '';
        return '<a class="pkg-step ' + cls + '" href="' + esc(pageUrl(f.docs[to])) + '">' + (!here && allDone ? '✓ ' : '') + esc(p.label) + count + '</a>';
      }).join('<span class="pkg-sep">→</span>') + '<span class="pkg-sep">→</span><a class="pkg-step pkg-summary-step" href="' + esc(window.GVUrl('package.html')) + '">Review &amp; download</a>';
      return '<div class="pkg-track"><span class="pkg-label">' + esc(pkgTitle(f) + ' — part ' + (cur + 1) + ' of ' + parts.length) + '</span>' +
        '<div class="pkg-steps">' + chips + '</div>' +
        '<button type="button" class="link pkg-restart" data-reset-pkg>Start the whole package over</button></div>';
    }
    var steps = f.docs.map(function (k, i) {
      /* green with a check = answered (even ones after this document, when coming back from the summary) */
      var isDone = (f.done || []).indexOf(k) > -1 || i < idx;
      var cls = i === idx ? 'pkg-current' : (isDone ? 'pkg-done' : 'pkg-upcoming');
      var label = (i !== idx && isDone ? '✓ ' : '') + esc(window.GVFlow.labelFor(k));
      return '<a class="pkg-step ' + cls + '" href="' + esc(pageUrl(k)) + '">' + label + '</a>';
    }).join('<span class="pkg-sep">→</span>') + (f.plan !== 'doc' ? '<span class="pkg-sep">→</span><a class="pkg-step pkg-summary-step" href="' + esc(window.GVUrl('package.html')) + '">Review &amp; download</a>' : '');
    var trackLabel = f.plan === 'doc' ? 'One document for each of you — ' + (idx + 1) + ' of ' + f.docs.length : pkgName(f) + ' package — document ' + (idx + 1) + ' of ' + f.docs.length;
    return '<div class="pkg-track"><span class="pkg-label">' + esc(trackLabel) + '</span>' +
      '<div class="pkg-steps">' + steps + '</div>' +
      (f.plan !== 'doc' ? '<button type="button" class="link pkg-restart" data-reset-pkg>Start the whole package over</button>' : '') + '</div>';
  }
  function renderPkgSummaryLink(f) {
    return '<div class="actions pkg-continue">' +
      '<p class="pkg-continue-note">That\u2019s the last document. ' + (paidUp() ? 'Next: download all ' + f.docs.length + ' at once.' : 'Next: pay once, then download all ' + f.docs.length + '.') + '</p>' +
      '<a class="btn btn-primary btn-lg" href="' + esc(window.GVUrl('package.html')) + '">' + (paidUp() ? 'Go to your downloads' : 'Finish: pay and download') + ' <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></a>' +
      '</div>';
  }
  /* Inside a package, each document's "How to sign" steps are shown ONCE, all together, on the package summary
     (package.html), instead of at the bottom of every document. Here the steps are saved for that page and left
     off this screen; a single-document purchase keeps them on its own screen. */
  function packageSigning() {
    var box = stepEl.querySelector('.instr'); if (!box) return;
    try {
      var all = JSON.parse(localStorage.getItem('grapevine.signing.v1') || '{}') || {};
      all[docId] = { label: window.GVFlow.labelFor(docId), html: box.innerHTML };
      localStorage.setItem('grapevine.signing.v1', JSON.stringify(all));
    } catch (e) { return; /* storage blocked: keep the steps here */ }
    var p = document.createElement('p');
    p.className = 'hint pkg-sign-note';
    p.innerHTML = 'The signing steps for this document are the first pages of the \u201cDownload all\u201d PDF on your <a href="' + esc(window.GVUrl('package.html')) + '">package summary</a>. <a href="' + esc(window.GVUrl('signing.html')) + '">How signing works</a>';
    box.parentNode.replaceChild(p, box);
  }
  /* HOW TO SIGN (30 Nov 2026, Greg: the full "How to sign" box made the last screen too long). The steps are no
     longer shown on the screen: one short line links to the Signing page (signing.html) and offers this document's
     own steps for the person's state as a separate PDF (js/will-export.js signingSheet), never part of the document.
     The steps box stays in the page, hidden, as the source of that PDF. A package's steps are still the first pages
     of its "Download all" PDF (js/package.js, built from GrapevineWill.signing). */
  /* (the deed worksheet was removed 30 Nov 2026, Greg: nobody read it) */
  function signingHelp() {
    if (kindKey === 'contacts') return;   /* nothing to sign: its short note says so */
    var box = stepEl.querySelector('.instr');
    if (!box || !window.GVExport || !window.GVExport.signingSheet) return;
    box.hidden = true;
    /* the date these documents use: their own answer, or (documents that don't ask) the one given on the others */
    var docDate = 'signingDate' in answers ? answers.signingDate : (DATE_FILL_KINDS[kindKey] ? readProfile().signingDate : '');
    if (!clean(docDate)) box.insertAdjacentHTML('beforeend', '<p class="instr-date"><strong>The date:</strong> it isn’t filled in ahead of time. Every date line in the document is left blank, so you write in the date by hand on the day you sign.</p>');
    var label = (window.GVFlow && window.GVFlow.baseLabel) ? window.GVFlow.baseLabel(docId) : 'Your document';
    box.insertAdjacentHTML('afterend', '<div class="sign-line" id="how-to-sign"><p><strong>Signing:</strong> who must be there when you sign depends on the document and your state. ' +
      '<a href="' + esc(window.GVUrl('signing.html')) + '">How signing works</a></p>' +
      '<div class="instr-btns"><button type="button" class="btn btn-secondary btn-sm" data-sign-pdf>Download your signing steps (PDF)</button></div>' +
      '<p class="hint instr-note" role="status"></p></div>');
    var line = box.nextElementSibling, msg = line.querySelector('.instr-note');
    function sheet() {
      return window.GVExport.signingSheet([{ label: label, html: box.innerHTML }]);
    }
    function saveBlob(blob, name) {
      var a = document.createElement('a'), u = URL.createObjectURL(blob);
      a.href = u; a.download = name; document.body.appendChild(a); a.click();
      /* keep the file for 10 minutes (27 Dec 2026): an iPhone asks before it downloads, and deleting the file after a
         second left the person with an error instead of their document */
      setTimeout(function () { a.remove(); }, 1500);
      setTimeout(function () { URL.revokeObjectURL(u); }, 600000);
    }
    var FILE = 'Tovakin-How-to-Sign.pdf';
    line.querySelector('[data-sign-pdf]').addEventListener('click', function () {
      sheet().then(function (blob) { saveBlob(blob, FILE); msg.textContent = 'Your signing steps are downloading to your Downloads folder.'; })
        .catch(function () { msg.textContent = 'We could not build the signing steps PDF. Please reload the page and try again.'; });
    });
  }
  /* a home moves into a trust by a new deed, which Tovakin doesn't make: the living trust's last screen says where to get
     one (22 Dec 2026, Greg). On the screen only, never in the document or its signing steps. Same words in js/package.js. */
  function deedReferral() {
    if (BLANK || (kindKey !== 'trust' && kindKey !== 'trustjoint')) return;
    var after = stepEl.querySelector('.sign-line, .pkg-sign-note') || stepEl.querySelector('.sum');
    if (after) after.insertAdjacentHTML('afterend', '<div class="sign-line deed-help"><p><strong>Need a deed to move your home into your trust?</strong> ' +
      '<a href="https://www.deedclaim.com/" target="_blank" rel="noopener">DeedClaim</a> prepares deeds online for all 50 states. It\u2019s a separate company, and we don\u2019t receive a fee for mentioning it. A local real estate attorney can also help.</p></div>');
  }
  /* the blank template of this document, set to the person's state (never blurred) */
  function blankHref() {
    return location.pathname.split('/').pop() + '?blank=1' + (SPOUSE2 ? '&spouse=2' : '') + (answers.state ? '&state=' + encodeURIComponent(answers.state) : '');
  }
  /* Before payment, the last screen says what's true: the answers are complete and the whole document can be read
     below, marked as a preview (22 Dec 2026, Greg: it used to say the wording was blurred, which stopped being true when
     GV_PREVIEW_BLUR was turned off on 23 Oct 2026; that wording is kept for when it is on). After payment it's "ready to review" as before. */
  function reviewBeforePay() {
    if (BLANK || paidUp()) return;
    var title = stepEl.querySelector('.q-title'), sub = stepEl.querySelector('.q-sub');
    if (title) title.textContent = 'Your answers are complete';
    var blur = !!window.GV_PREVIEW_BLUR;
    var msg = (blur ? 'Check your answers below. The preview shows your answers and the headings; the rest of the wording is blurred until you pay.'
      : 'Check your answers, then read your whole document. It\u2019s all there before you pay, marked as a preview.') +
      (inFlowNow() ? ' When you\u2019ve answered everything, you\u2019ll pay once, then download it all.' : '') +
      (blur ? ' To read every word before you buy, open the full blank template.' : '');
    if (sub) sub.textContent = msg;
    var anchor = sub || title;
    if (anchor && !stepEl.querySelector('.blank-btn')) anchor.insertAdjacentHTML('afterend', !blur ? '<p class="blank-btn-row"><button type="button" class="btn btn-secondary blank-btn" data-pane="p">Read your document</button></p>' : '<p class="blank-btn-row"><a class="btn btn-secondary blank-btn" href="' + esc(blankHref()) + '" target="_blank" rel="noopener">Read the full blank template</a></p>');
  }
  /* WELCOME BACK FOR ONE DOCUMENT (22 Nov 2026): a document started on its own (not in a package) is remembered
     here, so the other pages of the site can show "Welcome back. Continue your Living Trust" (js/nav.js). A package
     has its own strip, from grapevine.flow.v1. */
  function saveLastDoc() {
    try {
      if (SPOUSE2 || inFlowNow()) return;
      var page = location.pathname.split('/').pop() || '';
      if (!/\.html$/.test(page)) return;
      /* just opening another document doesn't replace the one already under way (29 Dec 2026) */
      if (stepId === 'start') {
        var was = JSON.parse(localStorage.getItem('grapevine.lastdoc.v1') || 'null'), ans = was && was.ls && was.ls !== LS_KEY && JSON.parse(localStorage.getItem(was.ls) || 'null');
        if (ans && ans.step && ans.step !== 'start') return;
      }
      localStorage.setItem('grapevine.lastdoc.v1', JSON.stringify({ ls: LS_KEY, page: page, label: window.GVFlow ? window.GVFlow.baseLabel(kindKey) : '', paid: paidUp() }));
    } catch (e) { /* ignore */ }
  }
  function inFlowNow() {
    var fl = window.GVFlow && window.GVFlow.current();
    return !!(fl && fl.docs && fl.docs.indexOf(docId) > -1 && !(fl.plan === 'doc' && fl.docs.length === 1));
  }
  function renderPkgContinue(nextKind) {
    var label = window.GVFlow.labelFor(nextKind), page = pageUrl(nextKind);
    return '<div class="actions pkg-continue">' +
      '<p class="pkg-continue-note">This document is answered. Next is your ' + esc(label) + '.</p>' +
      '<a class="btn btn-primary btn-lg" href="' + esc(page) + '">Continue to your ' + esc(label) + ' <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></a>' +
      '</div>';
  }
  /* what the customer is about to pay, for the one "Continue to payment" button (price from js/plans.js) */
  function payOffer(f) {
    var GV = window.GV_PLANS, plan = (f && f.plan) || (window.GVPay ? window.GVPay.planForDoc(kindKey) : 'essentials');
    var hh = householdNow(f);
    if (plan === 'doc' && GV && (GV.trustSide || []).indexOf(kindKey) > -1) hh = 'single';
    var price = GV ? (plan === 'doc' && GV.docPrice ? GV.docPrice(kindKey, hh) : GV.priceFor(plan, hh)) : 0;
    var beta = false;
    try { beta = !!(window.GV_BETA && window.GV_BETA.on && localStorage.getItem('grapevine.beta') === '1' && localStorage.getItem('grapevine.beta.used') !== '1'); } catch (e) {}
    return { price: price, priceText: price ? (GV && GV.money ? GV.money(price) : '$' + price) : '', beta: beta };
  }
  function payButton(o) {
    return '<a class="btn btn-primary pay-btn" href="' + checkoutHref() + '">' +
      (o.beta ? 'Take the survey' : 'Continue to payment') +
      ' <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></a>';
  }
  function renderPkgComplete(f, thisKind) {
    var paid = paidUp();
    var rows = f.docs.map(function (k) {
      var label = window.GVFlow.labelFor(k);
      if (k === thisKind) return '<div class="pkg-done-row pkg-current-row"><span class="pkg-check">✓</span><span class="pkg-doc-name">Your ' + esc(label) + '</span><span class="pkg-here">You’re here</span></div>';
      return '<div class="pkg-done-row"><span class="pkg-check">✓</span><span class="pkg-doc-name">Your ' + esc(label) + '</span><a class="link" href="' + esc(pageUrl(k)) + '">' + (paid ? 'View or download' : 'Open') + '</a></div>';
    }).join('');
    var n = f.docs.length, o = payOffer(f);
    if (paid) {
      var allPdfBtn = n > 1 ? '<button type="button" class="btn btn-primary pay-btn" data-pkg-pdf>Download all ' + n + ' documents (PDF)</button>' : '';
      return '<div class="pkg-complete" id="pkg-complete"><h3>' + (f.plan === 'doc' ? 'Your documents are unlocked' : 'Your ' + esc(pkgName(f)) + ' package is unlocked') + '</h3>' +
        '<p>Download everything in one PDF, or open any document to download it on its own. Save your files now: your purchase is remembered only in this browser.</p>' +
        allPdfBtn + (n > 1 ? '<p class="pkg-status" id="pkg-status" role="status"></p><div class="pkg-save" id="pkg-save" hidden></div>' : '') + '<div class="pkg-done-list">' + rows + '</div></div>';
    }
    return '<div class="pkg-complete" id="pkg-complete"><h3>All ' + n + ' documents are ready</h3>' +
      '<p>' + (o.beta ? 'Last step: answer a short survey (about 5 minutes) and submit it. Then your documents are free to download.' : 'Pay ' + (o.priceText || '') + ' once to download them all.') + ' Previewing and changing your answers stay free.</p>' +
      payButton(o) + '<div class="pkg-done-list">' + rows + '</div></div>';
  }
  function insertHtmlBefore(html, ref) {
    var div = document.createElement('div'); div.innerHTML = html;
    ref.parentNode.insertBefore(div.firstChild, ref);
  }
  function addPaywallBanner() {
    var actions = stepEl.querySelector('.actions');
    if (!actions || paidUp()) return;
    if (!stepEl.querySelector('.pkg-complete')) {
      var fl = window.GVFlow && window.GVFlow.current();
      var o = payOffer(fl && fl.docs.indexOf(docId) > -1 ? fl : null);
      var banner = document.createElement('div');
      banner.className = 'unlock-banner';
      banner.innerHTML = '<p><strong>Your document is ready.</strong> ' + (o.beta ? 'Last step: answer a short survey (about 5 minutes) and submit it. Then your document is free to download.' : 'Pay ' + (o.priceText || '') + ' once to download it.') + ' Previewing and changing your answers stay free.</p>' + payButton(o);
      actions.parentNode.insertBefore(banner, actions);
      /* the living trust on its own: the Trust Package as the other choice (22 Dec 2026, Greg) */
      if ((kindKey === 'trust' || kindKey === 'trustjoint') && !missingSteps().length && window.GVUpgrade) {
        save();
        banner.insertAdjacentHTML('afterend', window.GVUpgrade('trustonly', kindKey === 'trustjoint' ? 'couple' : 'single', o.price));
      }
    }
    /* not paid yet: the download buttons stay out of sight (they would only bounce to checkout) so the
       banner is the one clear next step; "View your document" and the answers stay available */
    stepEl.querySelectorAll('[data-print], [data-word], [data-pdf], [data-pkg-pdf], .export-status').forEach(function (el) { el.hidden = true; el.style.display = 'none'; });
  }
  function go(id, opts) {
    stepId = id; errors = []; startSkip = null;
    draw(opts && opts.focus);
    if (!(opts && opts.quiet)) { var r = stepEl.getBoundingClientRect(); if (r.top < 0) window.scrollTo(0, window.scrollY + r.top - 100); }
  }
  /* "About you" (or "You") steps that only ask what is already answered -- typically the name, carried over
     from an earlier document -- are skipped on the way forward, with a note and a Change link on the next
     screen, so a name is never asked twice. A step with anything still unanswered (a spouse, a date of
     birth) is shown as usual. */
  var skipNote = null, resetPkgArmed = false;
  /* a screen is skipped when every answer on it was carried over from an earlier document and it's complete */
  function stepAllCarried(id) {
    var h = '';
    try { h = KIND.render[id](); } catch (e) { return false; }
    var keys = {};
    h.replace(/data-(?:k|list)="([^"]+)"/g, function (_, k) { keys[k] = 1; return _; });
    var list = Object.keys(keys);
    if (!list.length || !list.every(function (k) { return CARRIED[k]; })) return false;
    try { return !validateStep(id).length; } catch (e) { return false; }
  }
  function next() {
    errors = validateStep(stepId);
    var stOff = states.map[answers.state];
    if (stepId === 'start' && stOff && !stOff.supported && errors.indexOf(stOff.note) === -1) errors.push(stOff.note || 'Tovakin isn\u2019t available in that state yet.');
    if (errors.length) { draw(); return; }
    var vis = visibleSteps(answers), i = vis.map(function (s) { return s.id; }).indexOf(stepId);
    var j = Math.min(i + 1, vis.length - 1), skipped = [];
    while (j < vis.length - 1 && stepAllCarried(vis[j].id)) { skipped.push(vis[j]); j++; }
    skipNote = skipped.length ? { id: skipped[0].id, labels: skipped.map(function (x) { return x.label; }) } : null;
    go(vis[j].id);
  }
  function back() {
    var vis = visibleSteps(answers), i = vis.map(function (s) { return s.id; }).indexOf(stepId);
    go(vis[Math.max(i - 1, 0)].id);
  }

  /* ---------- "Pick someone you've already named": the same people (a spouse, a sister, a grown child) are
     often the trustee, executor, agent and health care agent across a whole package. When a box that asks
     for a person's name is in use, a row of buttons below it lists every person already named in ANY saved
     document on this device; one tap fills the box. Charities and trusts are left out, and so is the
     person making the document. Names are read fresh from the saved answers each time; nothing new is stored. ---------- */
  var PERSON_K = { agent: 1, agentName: 1, alt1Name: 1, alt2Name: 1, altAgentName: 1, altGuardian: 1, executor: 1, gAlt1: 1, gAlt2: 1,
    guardian: 1, otherTrustmaker: 1, partner: 1, spouse: 1, petCaretaker: 1, petAltCaretaker: 1, propAlt1: 1, propFidName: 1,
    affiantName: 1, determiner: 1, name2: 1, tm2Name: 1,
    adultName: 1, careName: 1, backupName: 1, p2Name: 1 };
  var PERSON_LISTS = { successors: 1, cotrustees: 1, coPRs: 1, trustees: 1, children: 1, excluded: 1, beneficiaries: 1, residuary: 1,
    coAgents: 1, recipients: 1, contacts: 1, trustmakers: 1 };
  function personRow(list, r) {
    if (!r) return false;
    if (list === 'beneficiaries' || list === 'residuary') { var ty = resType(r); return ty !== 'CHARITY' && ty !== 'TRUST' && ty !== 'SNT'; }
    return true;
  }
  /* every person-name value in one document's answers */
  function namesIn(a) {
    var out = [];
    if (!a || typeof a !== 'object') return out;
    Object.keys(PERSON_K).forEach(function (k) { if (typeof a[k] === 'string') out.push(a[k]); });
    Object.keys(PERSON_LISTS).forEach(function (l) {
      (Array.isArray(a[l]) ? a[l] : []).forEach(function (r) {
        if (personRow(l, r) && typeof r.name === 'string') out.push(r.name);
        if (l === 'beneficiaries' && r && r.contingent === 'named') out.push(r.contName);
      });
    });
    ['gifts', 'jointGifts'].forEach(function (l) {
      (Array.isArray(a[l]) ? a[l] : []).forEach(function (g) {
        if (g && !giftEntity(g) && g.to !== 'OTHER') { out.push(g.recipient); out.push(g.beneficiary); }
      });
    });
    var eg = a.eachGuardian || {};
    Object.keys(eg).forEach(function (i) { var g = eg[i] || {}; out.push(g.name, g.alt1, g.alt2); });
    return out;
  }
  /* the person (or two) making this document: never offered as a pick */
  function ownNames() {
    var own = [answers.name, answers.name1, answers.tm1Name];
    if (KIND.key === 'trustjoint') own.push(answers.name2);
    if (KIND.key === 'cert' && answers.trustmakers) own.push((answers.trustmakers[0] || {}).name);
    if (!SPOUSE2) own.push(readProfile().name);
    return own.map(clean).filter(Boolean);
  }
  function peopleBook() {
    var all = namesIn(answers), p = readProfile();
    all.push(p.name2);
    if (SPOUSE2) all.push(p.name);
    Object.keys(KINDS).forEach(function (k) {
      [KINDS[k].ls, KINDS[k].ls + '.s2'].forEach(function (key) {
        if (key === LS_KEY) return;
        try { var sv = JSON.parse(localStorage.getItem(key) || 'null'); if (sv && sv.answers) all = all.concat(namesIn(sv.answers)); } catch (e) { /* ignore */ }
      });
    });
    var own = ownNames(), book = [];
    all.forEach(function (n) {
      n = clean(n);
      if (!n || n.length < 3 || n.length > 80 || nameTokens(n).length < 2 || isTrustName(n) || isSntName(n)) return;
      if (own.some(function (o) { return sameName(o, n); })) return;
      for (var i = 0; i < book.length; i++) {
        if (sameName(book[i], n)) { if (n.length > book[i].length) book[i] = n; return; }
      }
      book.push(n);
    });
    return book;
  }
  /* is this box one that asks for a person's name? */
  function isPersonBox(t) {
    if (!t || t.tagName !== 'INPUT' || t.type !== 'text' && t.hasAttribute('type')) return false;
    if (t.hasAttribute('data-k')) {
      var k = t.getAttribute('data-k');
      if (k === 'name2' && KIND.key === 'trustjoint') return false;
      return !!PERSON_K[k];
    }
    if (t.hasAttribute('data-path')) return /^eachGuardian\.\d+\.(name|alt1|alt2)$/.test(t.getAttribute('data-path'));
    if (!t.hasAttribute('data-list')) return false;
    var l = t.getAttribute('data-list'), f = t.getAttribute('data-f'), r = (answers[l] || [])[+t.getAttribute('data-i')];
    if (l === 'trustmakers') return false;
    if (f === 'name') return !!PERSON_LISTS[l] && personRow(l, r);
    if (f === 'contName') return !!r && r.contingent === 'named';
    if (f === 'recipient' || f === 'beneficiary') return !!r && !giftEntity(r) && r.to !== 'OTHER';
    return false;
  }
  var picksFor = null;
  function closePicks() {
    var old = stepEl.querySelector('.name-picks'); if (old) old.remove();
    picksFor = null;
  }
  /* narrowed to names that match only while letters are being typed; on arrival every name shows */
  function showPicks(t, typing) {
    var book = peopleBook(), typed = typing ? clean(t.value).toLowerCase() : '';
    var list = book.filter(function (n) { return !sameName(n, t.value) && (!typed || n.toLowerCase().indexOf(typed) > -1 || nameTokens(n).some(function (w) { return w.indexOf(typed) === 0; })); }).slice(0, 8);
    var old = stepEl.querySelector('.name-picks');
    if (!list.length) { if (old) old.remove(); picksFor = t; return; }
    var box = old || document.createElement('div');
    box.className = 'name-picks';
    box.innerHTML = '<span class="name-picks-l">Someone you’ve already named:</span>' + list.map(function (n) {
      return '<button type="button" class="name-pick" data-name="' + esc(n) + '">' + esc(n) + '</button>';
    }).join('');
    /* below the whole row when the box sits in a row with other boxes (a share, a "Remove" button) */
    var after = t.closest('.rowitem') || t;
    if (box.previousElementSibling !== after) after.insertAdjacentElement('afterend', box);
    picksFor = t;
  }
  var justPicked = false;
  stepEl.addEventListener('focusin', function (e) {
    var t = e.target;
    if (justPicked) return;
    if (isPersonBox(t)) showPicks(t);
    else if (!(t.closest && t.closest('.name-picks'))) closePicks();
  });
  stepEl.addEventListener('input', function (e) { if (e.target === picksFor) showPicks(e.target, true); });
  /* keep the name box focused while a pick is pressed, so the row doesn't vanish under the finger */
  stepEl.addEventListener('mousedown', function (e) { if (e.target.closest('.name-pick')) e.preventDefault(); });
  stepEl.addEventListener('click', function (e) {
    /* clicking back into a box that already has the cursor shows the names again */
    if (e.target === picksFor && e.target === document.activeElement && !stepEl.querySelector('.name-picks')) { showPicks(e.target); return; }
    var b = e.target.closest('.name-pick'); if (!b || !picksFor) return;
    var t = picksFor;
    t.value = b.getAttribute('data-name');
    closePicks();
    t.dispatchEvent(new Event('input', { bubbles: true }));
    t.dispatchEvent(new Event('change', { bubbles: true }));
    picksFor = t;
    justPicked = true; t.focus(); justPicked = false;
  });
  stepEl.addEventListener('focusout', function () {
    setTimeout(function () {
      var a = document.activeElement;
      if (picksFor && a !== picksFor && !(a && a.closest && a.closest('.name-picks'))) closePicks();
    }, 150);
  });

  /* ---------- events ---------- */
  root.addEventListener('input', function (e) {
    var t = e.target;
    if (t.matches('input[type="text"], input[type="date"], input[type="tel"], input[type="email"], input:not([type]), input[inputmode], select, textarea')) {
      if (t.hasAttribute('data-path')) setPath(answers, t.getAttribute('data-path'), t.value);
      else if (t.hasAttribute('data-k')) answers[t.getAttribute('data-k')] = t.value;
      else if (t.hasAttribute('data-list')) answers[t.getAttribute('data-list')][+t.getAttribute('data-i')][t.getAttribute('data-f')] = t.value;
      if (t.getAttribute('data-k') === 'trustName') answers.trustNameAuto = false;
      if (t.getAttribute('data-k') === 'adultRel' || t.getAttribute('data-k') === 'adultName') {
        var mpn = document.getElementById('minor-parent-note');
        if (mpn) { mpn.innerHTML = minorParentNote(answers); mpn.hidden = !minorAdultIsParent(answers); }
      }
      if (t.getAttribute('data-f') === 'share') {
        var tot = answers.beneficiaries.reduce(function (s, b) { return s + (parseFloat(b.share) || 0); }, 0), p = document.getElementById('pct-total');
        if (p) p.textContent = 'Shares add up to ' + fmtShare(tot) + '%. They need to add up to 100%.';
      }
      save(); schedulePreview();
    }
  });
  root.addEventListener('change', function (e) {
    var t = e.target;
    if (!t.matches('input, select')) return;
    if (t.id === 'mirror-on') {
      mirrorOpen = t.checked;
      var mp = document.getElementById('mirror-panel'); if (mp) mp.hidden = !t.checked;
      return;
    }
    if (t.type === 'checkbox') {
      if (t.hasAttribute('data-k')) answers[t.getAttribute('data-k')] = t.checked;
      if (t.getAttribute('data-k') === 'signCountyOther' && !t.checked) { answers.signingCounty = answers.county; answers.signCountyFrom = answers.county; }
      else if (t.hasAttribute('data-list')) answers[t.getAttribute('data-list')][+t.getAttribute('data-i')][t.getAttribute('data-f')] = t.checked;
    } else if (t.type === 'radio' || t.tagName === 'SELECT') {
      if (t.hasAttribute('data-k')) answers[t.getAttribute('data-k')] = t.value;
      else if (t.hasAttribute('data-list')) answers[t.getAttribute('data-list')][+t.getAttribute('data-i')][t.getAttribute('data-f')] = t.value;
      else if (t.hasAttribute('data-path')) setPath(answers, t.getAttribute('data-path'), t.value);
      if (t.name === 'forWho' && chooseWho(t.value)) return;
      if (KIND.key === 'will' && t.name === 'residuary') applyPreset(t.value);
    }
    /* a new state: a county from the old state's list no longer fits, so it is cleared */
    if (t.getAttribute('data-k') === 'state' && clean(answers.county)) {
      var nAb = (window.HCD_STATE_ABBR || {})[answers.state], nList = (window.HCD_COUNTY_DATA || {})[nAb] || [];
      if (!nList.some(function (c) { return countyKey(c) === countyKey(answers.county); })) {
        answers.county = '';
        if ('signingCounty' in answers && !answers.signCountyOther) { answers.signingCounty = ''; answers.signCountyFrom = ''; }
      }
    }
    /* the home county and the signing county on one screen: redraw so the signing county follows it at once */
    if (t.getAttribute('data-k') === 'county' && document.querySelector('[data-k="signCountyOther"], select[data-k="signingCounty"]')) {
      save(); draw('[data-k="county"]'); schedulePreview(); return;
    }
    if (t.hasAttribute('data-rerender')) {
      errors = [];
      var sel = t.type === 'radio' ? 'input[name="' + t.name + '"]:checked'
        : (t.hasAttribute('data-k') ? '[data-k="' + t.getAttribute('data-k') + '"]'
          : (t.hasAttribute('data-list') ? '[data-list="' + t.getAttribute('data-list') + '"][data-i="' + t.getAttribute('data-i') + '"][data-f="' + t.getAttribute('data-f') + '"]' : null));
      draw(sel);
    } else { save(); schedulePreview(); }
  });
  var resetArmed = false;
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-mirror-apply')) applyMirror();
    else if (b.hasAttribute('data-next')) next();
    else if (b.hasAttribute('data-back')) back();
    else if (b.hasAttribute('data-goto')) go(b.getAttribute('data-goto'));
    else if (b.hasAttribute('data-quiet-keep')) { quiet = ''; draw(); }
    else if (b.hasAttribute('data-quiet-reset')) {
      if (!quietArmed) { quietArmed = true; b.textContent = quiet === 'pkg' ? 'Click again to erase your answers in every document' : 'Click again to erase your answers'; setTimeout(function () { quietArmed = false; if (b.isConnected) b.textContent = 'Start over'; }, 5000); return; }
      quietArmed = false;
      if (quiet === 'pkg') { quiet = ''; window.GVQuiet.touch(docId); location.href = window.GVUrl(window.GVFlow.restart()); return; }
      quiet = ''; answers = clone(KIND.empty); restored = false; startSkip = null;
      try { localStorage.removeItem(LS_KEY); } catch (x) { /* ignore */ }
      go('start');
    }
    else if (b.hasAttribute('data-add')) {
      var k = b.getAttribute('data-add'); answers[k].push(clone(KIND.rows[k]));
      draw('[data-list="' + k + '"][data-i="' + (answers[k].length - 1) + '"]');
    } else if (b.hasAttribute('data-remove')) {
      var k2 = b.getAttribute('data-remove'); answers[k2].splice(+b.getAttribute('data-i'), 1); draw();
    } else if (b.hasAttribute('data-print') || b.hasAttribute('data-word') || b.hasAttribute('data-pdf')) {
      if (!paidUp()) { location.href = checkoutHref(); return; }
      var isPrint = b.hasAttribute('data-print');
      caGate(function () { if (isPrint) printViaPdf(); else runExport('pdf'); });
    }
    else if (b.hasAttribute('data-pkg-pdf')) {
      if (!paidUp()) { location.href = checkoutHref(); return; }
      var f = window.GVFlow && window.GVFlow.current();
      if (f) caGate(function () { downloadPackagePdf(f); });
    }
    else if (b.hasAttribute('data-pane')) { setPane(b.getAttribute('data-pane')); }
    else if (b.hasAttribute('data-reset-pkg')) {
      /* start the WHOLE package over: erase every document's answers and the details carried between them
         (purchases, the beta-tester flag and the code that stops emailed reminders are kept), then go to the package's first document */
      if (!resetPkgArmed) { resetPkgArmed = true; b.textContent = 'Click again to erase all answers in this package'; setTimeout(function () { resetPkgArmed = false; if (b.isConnected) b.textContent = 'Start the whole package over'; }, 5000); return; }
      var fl0 = window.GVFlow && window.GVFlow.current(), planKey = fl0 ? fl0.plan : '';
      try {
        Object.keys(localStorage).forEach(function (k) {
          if (k.indexOf('grapevine.') === 0 && k.indexOf('grapevine.paid.') !== 0 && k.indexOf('grapevine.beta') !== 0 && k !== 'grapevine.savelater.v1') localStorage.removeItem(k);
        });
      } catch (x) { /* ignore */ }
      var fl1 = planKey && window.GVFlow ? window.GVFlow.start(planKey) : null;
      location.href = fl1 && fl1.docs.length ? pageUrl(fl1.docs[0]) : window.GVUrl('pricing.html');
    }
    else if (b.hasAttribute('data-reset')) {
      if (!resetArmed) { resetArmed = true; b.textContent = 'Click again to erase your answers'; setTimeout(function () { resetArmed = false; if (b.isConnected) b.textContent = 'Start over'; }, 4000); }
      else { answers = clone(KIND.empty); resetArmed = false; restored = false; try { localStorage.removeItem(LS_KEY); } catch (x) { /* ignore */ } go('start'); }
    }
  });

  /* mobile: switch between the questions and the document */
  function setPane(p) {
    layout.setAttribute('data-pane', p);
    if (p === 'p' && previewStale) { previewStale = false; renderDoc(); }
    document.querySelectorAll('.pane-tabs button').forEach(function (t) { t.setAttribute('aria-pressed', t.getAttribute('data-pane') === p ? 'true' : 'false'); });
    /* on the blank template and the review screen the document always shows under the panel (css/will.css,
       12 Dec 2026), so "View your will" just scrolls down to it */
    var st = layout.getAttribute('data-step');
    if (p === 'p' && (st === 'review' || st === 'blank')) { var pv = document.querySelector('.preview'); if (pv) pv.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (p === 'p') window.scrollTo(0, 0);
  }
  document.querySelector('.pane-tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (b) setPane(b.getAttribute('data-pane'));
  });

  /* ---------- download the PDF or the Word file ---------- */
  function exportInfo() {
    var n = footerName();
    var who = (KIND.key === 'trustjoint' ? clean(answers.name1) : KIND.key === 'trust' ? clean(answers.name) : n).replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');
    return { base: KIND.file + (who ? '-' + who : ''), footer: KIND.footer(n || (/^(dpoa|dementia|hcd|hipaa)$/.test(KIND.key) ? 'Principal' : 'Testator')) };
  }
  function status(msg, bad) {
    var el = document.getElementById('export-status');
    if (el) { el.textContent = msg; el.className = 'hint export-status' + (bad ? ' bad' : ''); }
    /* the package box has its own line right under its button, so the message is where the person is looking */
    var pk = document.getElementById('pkg-status');
    if (pk) { pk.textContent = msg; pk.className = 'pkg-status' + (bad ? ' bad' : ''); }
  }
  /* after a long build some browsers (Safari) quietly ignore an automatic download, so the package box also
     offers a plain "Save" link the person clicks themselves -- that always downloads */
  function offerSave(blob, filename) {
    var box = document.getElementById('pkg-save'); if (!box) return;
    var url = URL.createObjectURL(blob);
    box.innerHTML = '<a class="btn btn-secondary" href="' + url + '" download="' + esc(filename) + '">Save the PDF again</a>' +
      '<span>If nothing downloaded, click this. The file is named <strong>' + esc(filename) + '</strong> and goes to your Downloads folder.</span>';
    box.hidden = false;
  }
  function anchorSave(blob, filename) {
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = filename; document.body.appendChild(a); a.click();
    /* keep the file for 10 minutes (27 Dec 2026): an iPhone asks before it downloads, and deleting the file after a
       second left the person with an error instead of their document */
    setTimeout(function () { a.remove(); }, 1000);
    setTimeout(function () { URL.revokeObjectURL(url); }, 600000);
    return Promise.resolve();
  }
  /* where the file went, for iPhone and iPad, which have no "Downloads folder" on the screen */
  var IOS_NOTE = /iphone|ipad|ipod/i.test(navigator.userAgent || '') || (/macintosh/i.test(navigator.userAgent || '') && navigator.maxTouchPoints > 1)
    ? ' On an iPhone or iPad, tap Download if you\u2019re asked, then open the Files app and look in Downloads.' : '';
  function deliver(blob, filename) {
    if (window.claude && window.claude.use) {
      return window.claude.use('downloads').then(function (d) { return d ? d.save({ filename: filename, data: blob }) : anchorSave(blob, filename); });
    }
    return anchorSave(blob, filename);
  }
  function exportOptions() {
    var info = exportInfo();
    return { footer: info.footer, draftLabel: draft ? draftLabel : '', title: info.footer, base: info.base, notice: true, whole: kindKey === 'minortravel' };
  }
  /* Print opens the finished PDF (footer, "Page X of Y" and all) instead of printing the web page: browsers
     like Safari and DuckDuckGo ignore the page-footer instructions the web page's own print mode relies on,
     so a printout straight from the page came out with no footer. The PDF always has it. */
  /* California: written consent before the first delivery (js/ca-consent.js) */
  function caGate(fn) { if (window.GVCaConsent) window.GVCaConsent.require(fn); else fn(); }
  function withMail(cb) { if (window.GVMail) return cb(); var s = document.createElement('script'); s.src = 'js/mailorder.js?v=20261206a'; s.onload = cb; document.head.appendChild(s); }
  function printViaPdf() {
    function pageFallback() { setFooter(); setPane('p'); setTimeout(function () { window.print(); }, 50); }
    if (!window.GVExport || !window.GVExport.printStart) { pageFallback(); return; }
    /* the new tab (where one is needed) must open inside this click, before the PDF is built */
    var job = window.GVExport.printStart(), opts = exportOptions();
    status('Preparing your document to print...');
    window.GVExport.pdf(docBlocks(), opts)
      .then(function (blob) { return job.show(blob, opts.base + '.pdf', deliver); })
      .then(function (msg) { status(msg); })
      .catch(function () { job.cancel(); status('', false); pageFallback(); });
  }
  var autoDownload = false;   /* the download started by itself after payment (?download=all) */
  function runExport(kind) {
    if (closedState()) { status(closedState().note, true); return Promise.resolve(); }
    if (!window.GVExport) { status('The export tools did not load. Try Print instead.', true); return; }
    var opts = exportOptions(), blocks = docBlocks();
    status(kind === 'pdf' ? 'Preparing your PDF...' : 'Preparing your Word file...');
    var work = kind === 'pdf' ? window.GVExport.pdf(blocks, opts) : Promise.resolve(window.GVExport.docx(blocks, opts));
    return work
      .then(function (blob) { return deliver(blob, opts.base + (kind === 'pdf' ? '.pdf' : '.docx')); })
      .then(function () { status((autoDownload ? 'Your download has started. If you don\u2019t see it in your Downloads folder, click Download PDF.' : 'Done. Your file has page numbers on every page.') + IOS_NOTE); autoDownload = false; })
      .catch(function (e) {
        if (e && e.code === 'declined') status('Cancelled.');
        else status('We could not create the file. Please try Print instead.', true);
      });
  }

  /* ---------- download a whole package as one PDF: reuses every OTHER document's own page to
     render itself (a hidden iframe per document), rather than re-implementing each document's
     per-state loading here -- each page already knows how to build its own blocks correctly.
     window.GrapevineWill.blocks()/.text() (below) is what a hidden iframe is read through. ---------- */
  function loadKindBlocks(kind) {
    return new Promise(function (resolve, reject) {
      var iframe = document.createElement('iframe');
      iframe.setAttribute('aria-hidden', 'true');
      iframe.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;left:-9999px;top:-9999px;';
      var settled = false;
      var giveUp = setTimeout(function () { finish(true); }, 8000);
      function cleanup() { clearTimeout(giveUp); if (iframe.parentNode) iframe.parentNode.removeChild(iframe); }
      function finish(useWhateverWeHave) {
        if (settled) return;
        var api = iframe.contentWindow && iframe.contentWindow.GrapevineWill;
        if (!api) { settled = true; cleanup(); if (useWhateverWeHave) resolve({ blocks: [], footer: '' }); else reject(new Error('no app for ' + kind)); return; }
        settled = true; var got = { blocks: api.blocks(), footer: api.exportOptions().footer }; cleanup(); resolve(got);
      }
      iframe.addEventListener('load', function () {
        var prevText = null, stableReads = 0, tries = 0;
        (function poll() {
          if (settled) return;
          var api = iframe.contentWindow && iframe.contentWindow.GrapevineWill;
          if (!api) { tries++; if (tries > 70) return finish(true); setTimeout(poll, 100); return; }
          var text = api.text();
          if (text === prevText) { stableReads++; if (stableReads >= 2) return finish(false); }
          else { stableReads = 0; prevText = text; }
          tries++;
          if (tries > 70) return finish(false);
          setTimeout(poll, 100);
        })();
      });
      iframe.src = pageUrl(kind);
      document.body.appendChild(iframe);
    });
  }
  function downloadPackagePdf(f) {
    if (!window.GVExport) { status('The export tools did not load. Try downloading each document instead.', true); return; }
    status('Preparing your package PDF... this can take a moment for a longer package.');
    Promise.all(f.docs.map(function (k) { return k === docId ? Promise.resolve({ blocks: docBlocks(), footer: exportOptions().footer }) : loadKindBlocks(k); }))
      .then(function (allBlocks) {
        var combined = [];
        allBlocks.forEach(function (r, i) { if (i > 0) combined.push({ k: 'break', footer: r.footer }); combined.push.apply(combined, r.blocks); });
        var who = clean(readProfile().name || footerName());
        var file = who.replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');
        var opts = { footer: (allBlocks[0] && allBlocks[0].footer) || (pkgName(f) + ' Package of ' + (who || 'Your Documents')), draftLabel: draft ? draftLabel : '', title: pkgName(f) + ' Package', base: 'Tovakin-' + pkgName(f) + '-Package' + (file ? '-' + file : ''), notice: true };
        return window.GVExport.pdf(combined, opts).then(function (blob) { offerSave(blob, opts.base + '.pdf'); return deliver(blob, opts.base + '.pdf'); });
      })
      .then(function () { status('Done. Your package PDF is downloading to your Downloads folder. It has every document, with page numbers running all the way through.'); })
      .catch(function () { status('We could not build the combined PDF. Try downloading each document instead.', true); });
  }

  /* test hook: lets the page be checked without typing */
  window.GrapevineWill = {
    state: function () { return answers.state || ''; },
    setAnswers: function (o) { Object.assign(answers, o); draw(); },
    load: function (name) { return new Promise(function (ok) { dpLoad(name, ok); }); },
    text: function () { var o = closedState(); return o ? o.note : docText(); }, html: function () { var o = closedState(); return toHtml(o ? o.note : docText()); }, blocks: docBlocks, exportOptions: exportOptions,
    vars: function () { return buildVars(answers, states, tpl.settings); }, validate: function (id) { return validateStep(id); }, applyPreset: applyPreset,
    /* this document's "How to sign" steps, built fresh from the current answers (the package summary's signing sheet) */
    signing: function () { if (closedState()) return toHtml(closedState().note); return toHtml(renderNodes(sign.nodes, buildVars(answers, states, tpl.settings)), 'signing').replace(/<span class="(?:fill|blank)">/g, '<span>'); }
  };

  /* a "See the blank template" link above every document preview; on the blank page itself, the heading says so */
  (function () {
    var head = document.querySelector('.preview-head'), hero = document.querySelector('.will-hero');
    if (BLANK) {
      var h1 = hero && hero.querySelector('h1'), over = hero && hero.querySelector('.overline'), sw = hero && hero.querySelector('.kind-switch');
      if (over) over.textContent = 'Blank template';
      if (h1) h1.textContent = 'See it before you buy';
      var ld = hero && hero.querySelector('.lead'); if (ld) ld.textContent = 'This is the full document with nothing filled in yet, so you can see exactly what you would be getting before you pay.';
      if (sw) sw.hidden = true;
      var ph = head && head.querySelector('h2'); if (ph) ph.textContent = 'The blank template';
      return;
    }
    if (head && !head.querySelector('.blank-link')) {
      var a = document.createElement('a');
      a.className = 'blank-link'; a.target = '_blank'; a.rel = 'noopener';
      a.href = blankHref();
      a.textContent = 'See the blank template';
      head.appendChild(a);
    }
  })();

  /* THE QUESTION FIRST ON PHONES (22 Dec 2026, Greg): the introduction folds into "About this document" on a phone, so
     the first question shows without scrolling. On wider screens it stays open, with no fold (css/will.css). */
  (function () {
    var box = document.querySelector('.will-hero .container');
    if (!box || BLANK || !window.matchMedia) return;
    var parts = box.querySelectorAll('.lead, .kind-switch'); if (!parts.length) return;
    var d = document.createElement('details'), wide = window.matchMedia('(min-width: 701px)');
    d.className = 'hero-more'; d.innerHTML = '<summary>About this document</summary>';
    box.insertBefore(d, parts[0]);
    parts.forEach(function (el) { d.appendChild(el); });
    d.open = wide.matches;
    if (wide.addEventListener) wide.addEventListener('change', function () { d.open = wide.matches; });
  })();

  draw(null);
  if (location.hash === '#how-to-sign') setTimeout(function () { var hs = document.getElementById('how-to-sign'); if (hs) hs.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 500);
  /* arriving from the "payment received" page (?download=all): bring the download box into view */
  var dlFlow = window.GVFlow && window.GVFlow.current();
  if (/[?&]download=all\b/.test(location.search) && dlFlow && !(dlFlow.plan === 'doc' && dlFlow.docs.length === 1) && dlFlow.docs.indexOf(docId) > -1 && !/[?&]export=1\b/.test(location.search)) {
    location.replace(window.GVUrl('package.html') + '?download=all');
  } else if (/[?&]download=all\b/.test(location.search)) {
    /* one document (a single document or the Living Trust): open its last screen, where Download PDF and Print are,
       bring the Download button into view, and start the download itself so "Download your document" on the payment
       page is one click (1 Nov 2026). Only a paid, finished document starts by itself; otherwise the button waits. */
    if (stepId !== 'review' && KIND.steps.some(function (s) { return s.id === 'review'; })) go('review', { quiet: true });
    setTimeout(function () {
      var box = document.getElementById('pkg-complete');
      if (box) { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); var b = box.querySelector('[data-pkg-pdf]'); if (b) b.focus(); return; }
      var tries = 0;
      (function startDownload() {
        var pdf = stepEl.querySelector('[data-pdf]');
        if (pdf && paidUp() && !missingSteps().length && !/^@center .*Loading the/.test(docText())) {
          pdf.scrollIntoView({ behavior: 'smooth', block: 'center' }); pdf.focus();
          autoDownload = true; history.replaceState(null, '', location.pathname + location.search.replace(/([?&])download=all\b&?/, '$1').replace(/[?&]$/, '') + location.hash);
          pdf.click();
        } else if (++tries < 40) setTimeout(startDownload, 250);
        else if (pdf) { pdf.scrollIntoView({ behavior: 'smooth', block: 'center' }); pdf.focus(); status('Your document is unlocked. Click Download PDF to save it.'); }
      })();
    }, 500);
  }
})();
