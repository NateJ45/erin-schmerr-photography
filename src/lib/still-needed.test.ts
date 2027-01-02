import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  allNeeds,
  NEED_IDS,
  needTitle,
  publishedOnly,
  stillNeeded,
  stillNeededRule,
  stockPictures,
  stockPicturesRule,
  type NeedDoc,
} from './still-needed.ts';
import type { CheckupContext } from './studio-checkup.ts';

const photo = { asset: { _ref: 'image-x' } };
const home = (...blocks: object[]): NeedDoc => ({
  _id: 'homePage',
  _type: 'homePage',
  pageBuilder: blocks,
});
const need = (docs: NeedDoc[], id: string) =>
  allNeeds(publishedOnly(docs)).find((n) => n.id === id);

describe('still-needed', () => {
  it('opens the first field that is empty, by its key', () => {
    const page: NeedDoc = {
      _id: 'page-sessions',
      _type: 'page',
      pageBuilder: [
        {
          _type: 'sessionOffers',
          _key: 'offers',
          offers: [
            { _key: 'a', name: 'Families', from: 'the price' },
            { _key: 'b', name: 'Creative', from: '$[price]' },
            { _key: 'c', name: 'Digitals', confirmed: false },
          ],
        },
      ],
    };
    const prices = need([page], 'prices')!;
    // The offer she has not confirmed is not asked for a price; it has a row of its own.
    assert.deepEqual([prices.have, prices.of, prices.done], [1, 2, false]);
    assert.deepEqual(prices.target, {
      doc: 'page-sessions',
      type: 'page',
      field: 'pageBuilder[_key=="offers"].offers[_key=="b"].from',
    });
    assert.equal(need([page], 'held-sessions')!.done, false);
  });

  it('counts every stock picture on the home page as unfinished', () => {
    const doc = home(
      { _type: 'pairedHero', _key: 'hero' },
      { _type: 'meetBand', _key: 'meet' },
      { _type: 'sessionScroll', _key: 'scroll' },
      { _type: 'wallFeature', _key: 'wall' },
    );
    const ids = stillNeeded(publishedOnly([doc])).map((n) => n.id);
    assert.deepEqual(ids, ['opening-photos', 'meet-photo', 'session-photos', 'wall-photo']);
    const half = home({
      _type: 'pairedHero',
      _key: 'hero',
      pairs: [{ _key: 'p', left: photo, right: null }],
    });
    const hero = need([half], 'opening-photos')!;
    assert.deepEqual([hero.have, hero.of], [1, 2]);
    assert.equal(hero.target.field, 'pageBuilder[_key=="hero"].pairs[_key=="p"].right');
  });

  it('names every stock picture on the site, one by one', () => {
    const doc = home({ _type: 'pairedHero', _key: 'hero' }, { _type: 'wallFeature', _key: 'wall' });
    const stock = stockPictures(publishedOnly([doc]));
    assert.equal(stock.length, 11); // five pairs turn on the first screen, and the wide band
    assert.deepEqual(
      [stock[0].page, stock[0].place, stock[0].shows],
      ['Home page', 'Pair 1, left', 'a girl running through wildflowers'],
    );
    // One pair of hers takes all five stock pairs off; its empty half is the only one left.
    const begun = home({
      _type: 'pairedHero',
      _key: 'hero',
      pairs: [{ _key: 'p', left: photo, right: null }],
    });
    const left = stockPictures(publishedOnly([begun]));
    assert.deepEqual(
      left.map((s) => [s.place, s.target.field]),
      [['Pair 1, right', 'pageBuilder[_key=="hero"].pairs[_key=="p"].right']],
    );
  });

  it("the booking page's family card is a stock picture until the family session has one", () => {
    const sessions = (image?: object): NeedDoc => ({
      _id: 'page-sessions',
      _type: 'page',
      pageBuilder: [
        {
          _type: 'sessionOffers',
          _key: 'o',
          offers: [
            { _key: 'f', name: 'Families', photo: image },
            { _key: 'c', name: 'Creative' },
          ],
        },
      ],
    });
    const places = (doc: NeedDoc) => stockPictures(publishedOnly([doc])).map((s) => s.place);
    assert.deepEqual(places(sessions()), ['Families', 'The booking page, "Families"', 'Creative']);
    assert.deepEqual(places(sessions(photo)), ['Creative']);
  });

  it('a photograph taken out of another page is noticed too', () => {
    const about = (portrait?: object): NeedDoc => ({
      _id: 'aboutPage',
      _type: 'aboutPage',
      pageBuilder: [{ _type: 'aboutStory', _key: 's', portrait }],
    });
    assert.equal(need([about(photo)], 'about-photos')!.done, true);
    assert.deepEqual(need([about()], 'about-photos')!.stock, [
      {
        place: 'Beside your story',
        shows: 'a photographer with her camera',
        target: { doc: 'aboutPage', field: 'pageBuilder[_key=="s"].portrait' },
      },
    ]);
    // The opening has a place for each of its two photographs; an older page borrows the second.
    const opening = (more: object, spare?: object): NeedDoc => ({
      _id: 'aboutPage',
      _type: 'aboutPage',
      pageBuilder: [
        { _type: 'aboutOpening', _key: 'o', image: photo, ...more },
        { _type: 'aboutApproach', _key: 'a', image: spare },
        { _type: 'processFigures', _key: 'p', figures: [photo] },
      ],
    });
    assert.equal(need([opening({ imageRight: photo })], 'about-photos')!.done, true);
    assert.equal(need([opening({}, photo)], 'about-photos')!.done, true);
    const half = need([opening({})], 'about-photos')!;
    assert.equal(half.target.field, 'pageBuilder[_key=="o"].imageRight');
    assert.deepEqual(
      half.stock.map((s) => s.place),
      ['The opening, right'],
    );
    const guide = { cover: photo, wear: photo, prepare: photo, expect: photo };
    const contact: NeedDoc = { _id: 'contactPage', _type: 'contactPage', guidePhotos: guide };
    assert.equal(need([contact], 'guide-photos')!.target.field, 'guidePhotos.after');
  });

  it('the Checkup names each stock picture, and goes quiet when none is left', () => {
    const run = (docs: NeedDoc[]) =>
      stockPicturesRule().run({ published: docs } as unknown as CheckupContext);
    const found = run([home({ _type: 'wallFeature', _key: 'wall' })])!;
    assert.equal(found.label, '1 free stock picture is on the website, not your work');
    assert.equal(
      found.items![0].name,
      'Home page, The wide band: parents holding their toddler in low golden sun',
    );
    assert.equal(run([home({ _type: 'wallFeature', _key: 'wall', image: photo })]), null);
  });

  it('asks nothing about a block that is hidden or gone', () => {
    assert.equal(need([home()], 'mini-dates'), undefined);
    const hidden = home({ _type: 'miniSessions', _key: 'm', hidden: true });
    assert.equal(need([hidden], 'mini-dates'), undefined);
  });

  it('asks for the print sizes while there are none, then for the tick that they are hers', () => {
    const wall = (rest: object): NeedDoc => ({
      _id: 'page-sessions',
      _type: 'page',
      pageBuilder: [
        { _type: 'heirloomsSpec', _key: 'h', pieces: [{ _key: 'p', photos: [photo] }], ...rest },
      ],
    });
    const field = (rest: object) => need([wall(rest)], 'print-details')!.target.field;
    assert.equal(field({ sizesConfirmed: false }), 'pageBuilder[_key=="h"].sizes');
    const sizes = [{ _key: 's', name: 'Large' }];
    assert.equal(field({ sizes, sizesConfirmed: false }), 'pageBuilder[_key=="h"].sizesConfirmed');
    assert.equal(need([wall({ sizes, sizesConfirmed: true })], 'print-details')!.done, true);
    // The drawn wall has no stock picture: without hers it is left out, and the list says so.
    assert.equal(need([wall({})], 'sessions-photos')!.done, true);
    const bare = need([wall({ pieces: [{ _key: 'p' }] })], 'sessions-photos')!;
    assert.deepEqual([bare.done, bare.stock], [false, []]);
  });

  it('a mini date needs a real date and a photograph', () => {
    const tile = (when: string, image?: object) =>
      home({ _type: 'miniSessions', _key: 'm', tiles: [{ _key: 't', when, image }] });
    assert.match(need([tile('[date], [place]')], 'mini-dates')!.target.field!, /\.when$/);
    assert.match(need([tile('Saturday, Sharon Woods')], 'mini-dates')!.target.field!, /\.image$/);
    assert.equal(need([tile('Saturday, Sharon Woods', photo)], 'mini-dates')!.done, true);
  });

  it('asks about hair and makeup until the answer is in and no step waits for it', () => {
    const contact = (answer?: string): NeedDoc => ({
      _id: 'contactPage',
      _type: 'contactPage',
      answerHairMakeup: answer,
    });
    const steps = (confirmed: boolean): NeedDoc => ({
      _id: 'page-sessions',
      _type: 'page',
      pageBuilder: [
        { _type: 'sessionExperience', _key: 'x', steps: [{ _key: 'h', title: 'Hair', confirmed }] },
      ],
    });
    const waiting = need([contact('Yes, if you like.'), steps(false)], 'hair-makeup')!;
    assert.deepEqual([waiting.have, waiting.of], [1, 2]);
    assert.equal(waiting.target.field, 'pageBuilder[_key=="x"].steps[_key=="h"].confirmed');
    assert.equal(need([contact('Yes, if you like.'), steps(true)], 'hair-makeup')!.done, true);
  });

  it('one confirmed quote is enough, and drafts do not count', () => {
    const quote = (over: object): NeedDoc => ({
      _id: 't1',
      _type: 'testimonial',
      quote: 'They still talk about that afternoon.',
      ...over,
    });
    assert.equal(need([quote({ confirmed: false })], 'kind-words')!.done, false);
    assert.equal(need([quote({ confirmed: true })], 'kind-words')!.done, true);
    const draft = quote({ _id: 'drafts.t1', confirmed: true });
    assert.equal(need([quote({ confirmed: false }), draft], 'kind-words')!.done, false);
  });

  it('the Checkup says the same, and goes quiet when nothing is left', () => {
    const rule = stillNeededRule();
    const run = (docs: NeedDoc[]) => rule.run({ published: docs } as unknown as CheckupContext);
    const found = run([home({ _type: 'wallFeature', _key: 'wall' })])!;
    assert.equal(found.label, '1 thing only you can supply');
    assert.equal(found.items!.length, 1);
    assert.equal(run([home({ _type: 'wallFeature', _key: 'wall', image: photo })]), null);
  });

  it('every gap drawn in the preview is on the list, and every row has words', () => {
    const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) =>
      f.endsWith('.astro'),
    );
    const used = new Set(
      files.flatMap((f) =>
        [...readFileSync(join('src', f), 'utf8').matchAll(/<Gap\s+id="([^"]+)"/g)].map((m) => m[1]),
      ),
    );
    for (const id of used) assert.ok((NEED_IDS as string[]).includes(id), `${id} is not a need`);
    for (const id of NEED_IDS)
      assert.ok(needTitle(id).length > 10 && needTitle(id).length < 70, id);
  });
});
