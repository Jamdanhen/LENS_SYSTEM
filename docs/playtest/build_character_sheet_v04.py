"""Refresh the established v0.3 sheet for current table rules; retain prior drafts.

Outputs are static handwriting PDFs. Mara is a staged example, not a character
record update. Her capabilities, purchases, five-point start and four-point
post-boost balance are inherited unchanged from the approved fixture.
"""
from decimal import Decimal
from pathlib import Path
import hashlib
import json
import re

import pdfplumber
from pypdf import PdfReader
from build_character_sheet_v03 import Draft, MODULES, factor
from build_character_sheet_v02 import (
    Sheet, ROOT, OUT, ATTR, TASKS, FIELDS, NARROW, INK, TEAL, MUTED, PALE, white,
)

QA = ROOT / 'tmp/pdfs/character-sheet-v04'


class Refresh(Draft):
    def __init__(self, path, filled=False):
        super().__init__(path, filled)
        self.total = 7 if filled else 8
        self.c.setTitle('LENS | ' + ('Mara Vale desk rehearsal' if filled else 'Character sheet') + ' | v0.4')

    def t(self, x, y, value, size=9, font='Body', color=INK, align='left'):
        value = str(value).replace('V0.2', 'V0.4').replace('V0.3', 'V0.4')
        value = re.sub(r'module (0[1-7])', lambda m: 'module ' + MODULES[m[1]], value)
        value = value.replace('HOLT and Axis details: 06.', 'HOLT and Axis details: 07.')
        return Sheet.t(self, x, y, value, size, font, color, align)

    def header(self, title, module):
        Sheet.header(self, title, MODULES.get(module[:2], module[:2]) + module[2:])

    def check(self, x, y, label, marked=False, size=7.5):
        self.box(x, y, 10, 10, r=1)
        if marked:
            self.ln(x+2, y+2, x+8, y+8, TEAL, 1)
            self.ln(x+2, y+8, x+8, y+2, TEAL, 1)
        self.t(x+15, y+1, label, size)

    def play(self):
        # Keep the accepted attribute cards and quick-resource position.
        self.header('Character / play', '01 - Play')
        self.field(30, 97, 120, 'Player')
        self.field(165, 97, 165, 'Concept', 'Rigging foreman' if self.filled else '')
        self.field(345, 97, 170, 'Profile / classification', 'Ordinary / river district' if self.filled else '')
        self.field(530, 97, 52, 'Scale ref.', 'S1' if self.filled else '', 8)
        for i, (title, a, names, ds) in enumerate(ATTR):
            x, y = 30+(i % 3)*187, 143+(i // 3)*131
            self.box(x, y, 178, 123, r=5)
            self.ln(x+10, y+1, x+134, y+1, TEAL, 2)
            self.t(x+11, y+13, title, 11, 'Bold', TEAL)
            self.circ(x+157, y+19, 13)
            if self.filled:
                self.t(x+157, y+10, a, 19, 'Bold', TEAL, 'center')
            self.t(x+114, y+35, 'RANK', 6.2, 'Bold', MUTED, 'center')
            self.t(x+153, y+35, 'A + D', 6.2, 'Bold', MUTED, 'center')
            for j, (name, d) in enumerate(zip(names, ds)):
                yy = y+47+j*14
                self.t(x+11, yy+2, name, 8.2)
                self.box(x+104, yy, 22, 13, r=2)
                self.box(x+142, yy, 22, 13, PALE, r=2)
                if self.filled:
                    self.t(x+115, yy+2, d, 9, 'Bold', INK, 'center')
                    self.t(x+153, yy+2, a+d, 9, 'Bold', TEAL, 'center')
        x, y = 404, 274
        self.box(x, y, 178, 123, PALE, r=5)
        self.t(x+11, y+12, 'AT THE TABLE', 10, 'Bold', TEAL)
        self.t(x+11, y+35, 'INITIATIVE', 6.5, 'Bold', MUTED)
        self.t(x+95, y+35, 'AVAILABLE POINTS', 6.1, 'Bold', MUTED)
        self.box(x+11, y+47, 69, 30)
        self.box(x+95, y+47, 70, 30)
        if self.filled:
            self.t(x+46, y+55, 'Not set', 9, 'Body', MUTED, 'center')
            self.t(x+130, y+51, '4', 22, 'Bold', TEAL, 'center')
        self.t(x+11, y+88, 'READY / HELD RESPONSE', 6.2, 'Bold', MUTED)
        if self.filled:
            self.t(x+11, y+101, 'No held response', 8)
        self.ln(x+11, y+115, x+165, y+115)

        self.section(414, 'DAMAGE & STATUS SUMMARY', '/ temporary   X lasting   * mortal   |   one mark = one box')
        for i, (name, scope) in enumerate([('PHYSICAL', 'Might / Mobility'), ('MENTAL', 'Psyche / Influence')]):
            x, y = 30+i*187, 433
            self.box(x, y, 178, 122, r=5)
            self.t(x+10, y+9, name, 10, 'Bold', TEAL)
            self.t(x+10, y+25, scope, 6.7, 'Body', MUTED)
            for j in range(10):
                self.box(x+10+j*16, y+39, 14, 19, r=1)
                if self.filled and i == 0 and j < 3:
                    self.t(x+17+j*16, y+40, '/', 17, 'Bold', TEAL, 'center')
            for j, label in enumerate(['DAMAGE', '+ STATUS', '= LOAD']):
                xx = x+10+j*54
                self.t(xx, y+65, label, 6.1, 'Bold', MUTED)
                self.ln(xx, y+92, xx+43, y+92)
                if self.filled:
                    self.t(xx+20, y+77, '3' if i == 0 and j != 1 else '0', 11, 'Bold', TEAL, 'center')
            self.t(x+10, y+101, 'FUNCTION', 6.5, 'Bold', MUTED)
            self.ln(x+77, y+114, x+166, y+114)
            if self.filled:
                self.t(x+122, y+99, '75%' if i == 0 else '100%', 12, 'Bold', TEAL, 'center')
        x, y = 404, 433
        self.box(x, y, 178, 122, r=5)
        self.t(x+10, y+9, 'FRAMEWORK', 10, 'Bold', TEAL)
        self.t(x+10, y+25, 'Leverage / Condition accounting', 6.7, 'Body', MUTED)
        for j, label in enumerate(['ORDINARY', '+ LASTING X', '= LOAD']):
            xx = x+10+j*54
            self.t(xx, y+42, label, 5.8, 'Bold', MUTED)
            self.ln(xx, y+69, xx+43, y+69)
            if self.filled:
                self.t(xx+20, y+53, '0', 11, 'Bold', TEAL, 'center')
        self.t(x+10, y+79, 'No mortal-damage column.', 7.1, 'Body', MUTED)
        self.t(x+10, y+101, 'FUNCTION', 6.5, 'Bold', MUTED)
        self.ln(x+77, y+114, x+166, y+114)
        if self.filled:
            self.t(x+122, y+99, '100%', 12, 'Bold', TEAL, 'center')
        self.t(30, 565, 'LOAD  0-2: 100%   /   3-5: 75%   /   6-7: 50%   /   8-9: 25%   /   10+: lost Function', 8, 'Bold', MUTED)
        self.box(30, 585, 552, 31, PALE)
        self.t(40, 596, 'SHARED EXCHANGE', 7.4, 'Bold', TEAL)
        self.check(161, 595, 'Unused', self.filled)
        self.check(231, 595, 'Used')
        self.t(292, 596, 'STRUGGLE / LEDGER REF.', 6.3, 'Bold', MUTED)
        self.ln(426, 608, 570, 608)
        self.section(634, 'CURRENT CONDITION', 'Full ledger, restrictions, exchange and recovery: module 08.')
        self.box(30, 652, 552, 43)
        if self.filled:
            self.t(40, 660, '01 / Strained shoulder / later rigging mishap', 9, 'Bold')
            self.t(40, 679, 'Physical: 3 temporary slashes; no statuses. No Access loss. Recovery on 08.', 8)
        else:
            self.t(40, 660, 'ID / NAME / CAUSE / SCOPE', 6.5, 'Bold', MUTED)
            self.ln(207, 672, 570, 672)
            self.t(40, 681, 'MARKS OR STATUS / RESTRICTION', 6.2, 'Bold', MUTED)
            self.ln(227, 689, 570, 689)
        for i, (intent, raw) in enumerate([('Take the load', '67.32'), ('Repair the hoist', '54')]):
            y = 704+i*25
            self.box(30, y, 552, 22)
            self.t(40, y+7, intent if self.filled else 'COMMON EXPRESSION / ROUTE ON 02', 8, 'Bold', TEAL)
            self.t(462, y+7, 'RAW', 6.5, 'Bold', MUTED)
            self.t(550, y+5, raw if self.filled else '______', 10, 'Bold', TEAL, 'center')
        self.end()

    def expression(self):
        self.header('Expression / play', '07 - Expression')
        self.field(30, 101, 552, 'Intent / recipients / means', 'Rescue trapped workers using the archive chain hoist.' if self.filled else '')
        self.field(30, 140, 552, 'Access / actual challenge / scope', 'Before later injury; ordinary Access; D2 handling fixture; no extra count demand.' if self.filled else '', 8.5)
        self.section(188, 'START WITH THE COMMON EXPRESSION')
        self.box(30, 209, 552, 45, r=4)
        self.t(41, 219, 'Take the load' if self.filled else 'EXPRESSION / TRAINING ROUTE', 10 if self.filled else 7, 'Bold', TEAL)
        self.t(41, 238, '11 x 1.7 x 1.5 x 1.6 x 1.5' if self.filled else '(A + D) x Task x Field x Specialty x Precision factors', 8.4)
        self.t(467, 220, 'RAW', 7, 'Bold', MUTED)
        self.box(502, 216, 70, 31, PALE)
        if self.filled:
            self.t(537, 223, '67.32', 17, 'Bold', TEAL, 'center')
        self.section(279, 'APPLY WHAT FITS THIS ATTEMPT', 'Use x1 where no factor contributes. Scale is recorded separately.')
        labels = ['AXIS', 'ASPECT', 'EQUIPMENT', 'FUNCTION', 'CONTEXT', 'DIFFICULTY', '/ ACTIONS']
        vals = ['1', '1.1', '1', '1', '1.2', '0.588', '1']
        for i, (label, value) in enumerate(zip(labels, vals)):
            x = 30+i*552/7
            self.t(x+38, 300, label, 6.3, 'Bold', MUTED, 'center')
            self.box(x+2, 313, 73, 25)
            if self.filled:
                self.t(x+38, 320, value, 12, 'Bold', TEAL, 'center')
        self.field(30, 350, 349, 'Full value before final flooring', '67.32 x 1.1 x 1.2 x 0.588 = 52.2510912' if self.filled else '', 10)
        self.t(410, 353, 'FINAL RATING', 7, 'Bold', MUTED)
        self.box(499, 346, 83, 34, PALE)
        if self.filled:
            self.t(540, 351, '52', 23, 'Bold', TEAL, 'center')
        self.field(30, 391, 552, 'Context sources / why the Aspect and other factors apply', 'Rescue invokes the Aspect; one paid boost adds +0.20 context.' if self.filled else '', 8.5)
        self.section(439, 'RESOLUTION')
        for x, w, label, val in [(30,75,'Initial roll','28'), (117,143,'Continuation / reroll','None'), (272,94,'Final roll','28'), (378,78,'Margin','24'), (468,114,'Outcome','Success')]:
            self.field(x, 459, w, label, val if self.filled else '')
        for x, w, label, val in [(30,80,'Effects','3'), (123,89,'Complication','0'), (225,130,'Opposed / remaining','Unopposed / 3'), (368,214,'Allocation / spending','Free workers / boost 1 point')]:
            self.field(x, 501, w, label, val if self.filled else '', 8.5)
        self.section(553, 'SCOPE & APPLICATION', 'Each Effect is allocated once; no automatic second Scale multiplier.')
        self.field(30, 575, 270, 'Scale / comparable unit / target Scale', 'Matched ordinary S1; no conversion needed.' if self.filled else '', 8.1)
        self.field(312, 575, 270, 'Coverage: area OR selected / N / original U', 'One gate rescue; no selected-target test.' if self.filled else '', 8.1)
        self.field(30, 619, 270, 'Expansion Effects / final coverage / strength', 'No expansion; 3 Effects to free workers.' if self.filled else '', 8.1)
        self.field(312, 619, 270, 'Personal or whole-effect defense / mitigation', 'No opposition or defined armor in rescue.' if self.filled else '', 8.1)
        self.t(30, 661, 'Damage: compare common units, then floor target-unit H once; use ledger 08. Keep statuses separate.', 7.7, 'Body', MUTED)
        self.section(697, 'INITIATIVE / DELAY')
        for x, w, label in [(30,101,'Awareness Final'), (144,114,'Responsiveness Final'), (271,72,'Base'), (356,85,'Opening roll'), (454,128,'Result / current')]:
            self.field(x, 719, w, label)
        self.end()

    def possessions(self):
        self.header('Equipment / connections', '04 - Provisions')
        self.section(104, 'EQUIPMENT & RESOURCES', 'Record each provision and its actual scope; no automatic equipment grant.')
        rows = [
            ['Work clothes', 'Ordinary workwear; no defined armor mitigation', 'Not set', 'Scenario'],
            ['Utility tool', 'Ordinary tool; no numerical bonus granted', 'Not set', 'Scenario'],
            ['Line + rigging tools', 'Ordinary rigging means', 'Not set', 'Scenario'],
            ['Archive chain hoist', 'Access to installed equipment; not carried or owned', 'Not carried', 'Scenario'],
        ]
        self.table(30, 124, [127, 287, 66, 72], ['Item / quantity', 'Factor / mitigation / Scale / coverage / hands', 'Weight lb', 'Source'], rows if self.filled else [], 5, 36)
        self.t(30, 337, 'Include all worn and carried items. Record actual weights before assessing encumbrance.', 7.3, 'Body', MUTED)
        for x, w, label, val in [(30,100,'Total carried lb','Not set'), (143,82,'Q = Might + Str','11'), (238,95,'20Q / 30Q lb','220 / 330'), (346,103,'Encumbrance','Not assessed'), (462,120,'Affected Function','Pending burden')]:
            self.field(x, 357, w, label, val if self.filled else '', 8)
        self.t(30, 396, 'Completed Q-pound increments above 20Q; no duplicate Dissonance. Same-load lifting excludes that burden.', 7.2, 'Body', MUTED)
        self.section(426, 'PEOPLE & CONNECTIONS')
        self.table(30, 446, [169, 383], ['Person / group', 'Relationship / what I can call on'], [['Archive workers', 'People Mara refuses to abandon; no extra resource bonus.']] if self.filled else [], 2, 34)
        self.section(557, 'LANGUAGES')
        self.table(30, 577, [180, 292, 80], ['Language', 'Established scope', 'Source / paid'], [['Ordinary local language', 'Established ordinary use; no separate expertise ranks', 'Free grant']] if self.filled else [], 2, 31)
        self.section(689, 'PREPARATIONS & ONGOING EFFECTS')
        self.note_lines(30, 709, 552, 2, ['None established in this rehearsal.'] if self.filled else None)
        self.end()

    def conditions(self):
        self.header('Conditions / recovery', '08 - Ledger')
        self.t(30, 97, 'MASTER LEDGER / one entry per actual cause; front-page totals summarize these entries.', 8, 'Bold', TEAL)
        for i in range(2):
            y = 119+i*117
            self.box(30, y, 552, 108, r=4)
            self.field(41, y+8, 35, 'ID', '01' if self.filled and i == 0 else '')
            self.field(88, y+8, 307, 'Name / cause', 'Strained shoulder / later rigging mishap' if self.filled and i == 0 else '', 8.5)
            self.field(407, y+8, 163, 'Scope P / M / F', 'Physical' if self.filled and i == 0 else '')
            self.field(41, y+43, 217, 'Damage / X count OR separate status levels', '3 temporary slashes; 0 status' if self.filled and i == 0 else '', 8.2)
            self.field(270, y+43, 300, 'Actual restriction / Access', 'No Access loss; Function 75% from damage.' if self.filled and i == 0 else '', 8.2)
            self.field(41, y+78, 529, 'Recovery requirements / time / progress', 'Suitable care, rest, protection; ordinary Wounded baseline 1/day; none elapsed.' if self.filled and i == 0 else '', 8.2)
        self.section(367, 'SHARED ACCEPTED CONSEQUENCE', 'Once per Character per continuous struggle, across all three loci.')
        self.check(30, 388, 'Unused', self.filled)
        self.check(108, 388, 'Used')
        self.field(191, 384, 391, 'Struggle / when / affected locus', 'Not used in this desk rehearsal.' if self.filled else '', 8.5)
        self.field(30, 425, 270, 'New Xs / ordinary Load relieved / final Load')
        self.field(312, 425, 270, 'Condition ID / debilitating restriction')
        self.field(30, 465, 552, 'Defined recovery / approximate timing / actual defeat terms if resolved')
        self.t(30, 505, 'From lost Function: +25/50/75 points costs 1/2/3 Xs PLUS the Condition; end at Load 9/7/5.', 7.7, 'Body', MUTED)
        self.t(30, 519, 'Early use starts from current Function. Preserve all lasting marks; no bargain reverses resolved defeat.', 7.7, 'Body', MUTED)
        self.section(550, 'MORTAL CLOCKS & CARE', 'Physical / Mental only. Ten combined asterisks is the immediate endpoint.')
        rows = [['Physical', 'None / 0 *', 'No clock or care'], ['Mental', 'None / 0 *', 'No clock or care']]
        self.table(30, 570, [76, 171, 305], ['Locus', 'Active / held / stable; * count', 'Due round / helper / care start or readiness'], rows if self.filled else [[r[0], '', ''] for r in rows], 2, 28)
        self.field(30, 661, 552, 'Rest / treatment log: time, suitability, Condition ID, actual marks or status removed')
        self.t(30, 704, 'Ordinary Exhausted: 1/suitable hour; full 8-hour rest clears remaining matching exhaustion.', 7.8, 'Body', MUTED)
        self.t(30, 719, 'Ordinary Wounded: 1/suitable day (24 h). Lasting Xs require their defined recovery.', 7.8, 'Body', MUTED)
        self.t(30, 734, 'Hold mortal danger; optional D2 after 5 rounds. Convert stabilized * to X by qualifying rest or D1 care.', 7.4, 'Body', MUTED)
        self.t(30, 748, 'Conversion clears no boxes. Full care/exchange procedure: Recovery Reference. Repeat ledger pages as needed.', 7.3, 'Body', MUTED)
        self.end()

    def build(self):
        self.play()
        self.training()
        self.expression()
        self.identity()
        self.possessions()
        self.development()
        if not self.filled:
            self.holt()
        self.conditions()
        self.c.save()


def verify(path, filled):
    reader = PdfReader(path)
    texts = [p.extract_text() or '' for p in reader.pages]
    assert len(texts) == (7 if filled else 8)
    titles = ['Character / play', 'Training / Expressions', 'Expression / play',
              'Identity / provisions', 'Equipment / connections', 'Development / session']
    if not filled:
        titles.append('HOLT / Axes')
    titles.append('Conditions / recovery')
    for title, text in zip(titles, texts):
        assert title in text, title
    for _, _, names, _ in ATTR:
        assert all(n in texts[0] for n in names)
    combined = '\n'.join(texts)
    for label in ['DAMAGE & STATUS SUMMARY', 'SHARED EXCHANGE', 'MASTER LEDGER', 'MORTAL CLOCKS & CARE',
                  'No mortal-damage column.', '24 h', 'Conversion clears no boxes', 'SCOPE & APPLICATION']:
        assert label in combined, label
    if filled:
        for name, _ in TASKS + FIELDS:
            assert name in texts[1], name
        for _, name, _, _ in NARROW:
            assert name in texts[1], name
        for value in ['67.32', '54']:
            assert value in texts[1], value
        assert '52.2510912' in texts[2]
        assert '3 temporary slashes; 0 status' in texts[-1]
        assert 'Not used in this desk rehearsal.' in texts[-1]
    assert 'SCALE\nDIFFICULTY' not in texts[2]
    count = 0
    with pdfplumber.open(path) as pdf:
        for i, page in enumerate(pdf.pages, 1):
            for word in page.extract_words():
                assert 24 <= word['x0'] <= word['x1'] <= 588, (i, word)
                assert 15 <= word['top'] <= word['bottom'] <= 786, (i, word)
                count += 1
    return {'file': str(path), 'pages': len(texts), 'words_within_bounds': count}


def main():
    QA.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)
    previous = [p for p in OUT.glob('*sheet*.pdf') if 'v0.4' not in p.name]
    previous += [Path(__file__).with_name(n) for n in ('build_character_sheet_v02.py', 'build_character_sheet_v03.py')]
    hashes = {str(p): hashlib.sha256(p.read_bytes()).hexdigest() for p in previous}
    assert sum(a for _, a, _, _ in ATTR) == 26
    assert sum(sum(ds) for _, _, _, ds in ATTR) == 52
    assert all(d <= a for _, a, _, ds in ATTR for d in ds)
    assert 6*5*10 + 5*5*10 + 5*6*5 + 2*5*5 == 750
    raw = Decimal(11)
    for r in [7, 5, 6, 5]:
        raw *= Decimal(factor(r))
    assert raw == Decimal('67.32')
    assert Decimal(10)*Decimal('1.5')**3*Decimal('1.6') == Decimal('54')
    result = raw*Decimal('1.1')*Decimal('1.2')*Decimal('.588')
    assert result == Decimal('52.2510912') and int(result) == 52
    assert 52-28 == 24 and 1+(52-28)//10 == 3
    assert 125-60-20-20-20 == 5 and 5-1 == 4
    assert int(raw*Decimal('.75')*Decimal('.588')) == 29
    results = []
    for name, filled in [('lens-character-sheet-v0.4.pdf', False), ('lens-character-sheet-mara-example-v0.4.pdf', True)]:
        path = OUT/name
        Refresh(path, filled).build()
        results.append(verify(path, filled))
    assert all(hashlib.sha256(Path(p).read_bytes()).hexdigest() == h for p, h in hashes.items())
    report = {'outputs': results, 'character_math': 'passed', 'earlier_drafts_unchanged': hashes,
              'visual_qa': 'Pending final rendered-page inspection.'}
    (QA/'verification.json').write_text(json.dumps(report, indent=2), encoding='utf-8')
    print(json.dumps(results, indent=2))


if __name__ == '__main__':
    main()
