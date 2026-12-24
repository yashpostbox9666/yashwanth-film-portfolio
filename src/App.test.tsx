// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from './App';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('Yashwanth Filmmaking & Acting Portfolio', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  });

  it('renders hero identity, resume details, and tabbed short film showcase', async () => {
    await act(async () => {
      root.render(<App />);
    });

    expect(container.textContent).toContain('Yashwanth Mukkara');
    expect(container.textContent).toContain('@yashh_is_hhere');
    expect(container.querySelector('#instagramHubCard')?.textContent).toContain('@yash_visions');
    expect(container.textContent).toContain('Write.');
    expect(container.textContent).toContain('Direct.');
    expect(container.textContent).toContain('MAD x 808');
    expect(container.textContent).toContain('THE DESTINY');
    expect(container.textContent).toContain('THE PARALLEL ONE');

    // Switch to Screen Tests & Editing tab
    const reelsTab = container.querySelector('#tabReelsScripts') as HTMLButtonElement;
    await act(async () => {
      reelsTab.click();
    });
    expect(container.textContent).toContain('OG — Elevator Cut');
    expect(container.textContent).toContain('Amber Noir — Scene Study');

    // Switch to Audience Response tab
    const audienceTab = container.querySelector('#tabAudienceResponse') as HTMLButtonElement;
    await act(async () => {
      audienceTab.click();
    });
    expect(container.textContent).toContain('MAD x 808 — Audience Response I');
    expect(container.querySelector('#editingSkillsSection')?.textContent).toContain('Narrative & Micro-Short Editing');
    expect(container.querySelector('#editingSkillsSection')?.textContent).toContain('Social Media Lead Generation & Ad Creatives');
    expect(container.querySelector('#brandWorksSection')?.textContent).toContain('Sri Hari Hara Properties Private Limited');
    expect(container.querySelector('#brandWorksSection')?.textContent).toContain('Beach Blast');
    expect(container.querySelector('#brandWorksSection')?.textContent).toContain('Founder | Digital Marketing Specialist');

    // Verify all 7 Sri Hari Hara Properties Instagram campaign creatives & filter
    const shhGallery = container.querySelector('#sriHariHaraGallery');
    expect(shhGallery?.querySelectorAll('article[data-shh-shortcode]')).toHaveLength(7);
    expect(shhGallery?.textContent).toContain('Indraprastha – The Divine Village (Phase II)');
    expect(shhGallery?.textContent).toContain('1,500 Sq. Yds Commercial Plot – Near WIPRO Campus');
    expect(shhGallery?.textContent).toContain('SpaceVision’s Maitreya – Launch Brochure Carousel');

    // Verify Beach Blast 10-slide ThinkStartup pitch deck navigation
    const bbShowcase = container.querySelector('#beachBlastDeckShowcase');
    expect(bbShowcase?.textContent).toContain('SLIDE 01 / 10');
    const nextSlideBtn = container.querySelector('#btnBeachBlastNextSlide') as HTMLButtonElement;
    await act(async () => {
      nextSlideBtn.click();
    });
    expect(bbShowcase?.textContent).toContain('SLIDE 02 / 10');
    expect(bbShowcase?.textContent).toContain('n = 53 Surveyed');
  });

  it('opens process drawer spec cards, film dossier modal, kitbash letters, and Wall of Work screening room', async () => {
    await act(async () => {
      root.render(<App />);
    });

    // Click process drawer 02 · SCRIPT
    const drawerBtn = Array.from(container.querySelectorAll('#processCabinet button')).find((b) =>
      b.textContent?.includes('02 · SCRIPT')
    ) as HTMLButtonElement | undefined;
    expect(drawerBtn).toBeDefined();
    await act(async () => {
      drawerBtn?.click();
    });
    expect(container.querySelector('#processDrawerSpecCard')?.textContent).toContain('SCREENPLAY & PACING');

    // Click interactive kitbash letter 'M'
    const letterM = Array.from(container.querySelectorAll('#makingOfSection button')).find(
      (b) => b.getAttribute('title')?.includes('MISE-EN-SCÈNE')
    ) as HTMLButtonElement | undefined;
    await act(async () => {
      letterM?.click();
    });
    expect(container.querySelector('#kitbashLetterStatusPill')?.textContent).toContain('MISE-EN-SCÈNE');

    // Open Wall of Work dark CRT screening room via hanging medal
    const medal = container.querySelector('#btnHangingMedal') as HTMLButtonElement;
    await act(async () => {
      medal.click();
    });
    expect(container.querySelector('#wallOfWorkModal')).not.toBeNull();
    expect(container.textContent).toContain('MY WALL OF WORK');
  });

  it('displays all 9 Instagram reel and carousel showcase cards in the grid with filters', async () => {
    await act(async () => {
      root.render(<App />);
    });

    const grid = container.querySelector('#instagramFeedGrid');
    expect(grid).not.toBeNull();
    expect(grid?.querySelectorAll('article')).toHaveLength(9);
    expect(grid?.textContent).toContain('SKIBIDI SQUAD × POVS MATTER');
    expect(grid?.textContent).toContain('FIRESTORM — OG Recreation');

    const stillsBtn = container.querySelector('#btnIgFilterPosts') as HTMLButtonElement;
    await act(async () => {
      stillsBtn.click();
    });
    expect(grid?.querySelectorAll('article')).toHaveLength(2);

    const reelsBtn = container.querySelector('#btnIgFilterReels') as HTMLButtonElement;
    await act(async () => {
      reelsBtn.click();
    });
    expect(grid?.querySelectorAll('article')).toHaveLength(7);
  });
});
