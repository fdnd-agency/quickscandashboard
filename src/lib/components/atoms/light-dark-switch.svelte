<script>
  import { onMount } from 'svelte';

  let dark = $state(false);

  function apply() {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }

  onMount(() => {
    const saved = localStorage.getItem('theme');
    dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    apply();
  });

  function toggle() {
    dark = !dark;
    apply();
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }
</script>

<button
  class="switch"
  class:dark
  role="switch"
  aria-checked={dark}
  aria-label="Donkere modus"
  onclick={toggle}
>
  <span class="thumb">
    <!-- zonnetje -->
    <svg class="icon sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>

    <!-- maantje -->
    <svg class="icon moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  </span>
</button>

<style>
  .switch {
    /* de twee vormen: een heel klein cirkeltje en een volle cirkel.
       Ze hebben dezelfde opbouw, dus de browser kan ertussen animeren. */
    --hide: shape(from 50% 49%, arc to 50% 51% of 1% cw, arc to 50% 49% of 1% cw, close);
    --show: shape(from 50% 0%, arc to 50% 100% of 50% cw, arc to 50% 0% of 50% cw, close);

    --track: #bfdcff;
    --thumb: #ffd84d;

    all: unset;
    box-sizing: border-box;
    display: block;
    width: 4.5rem;
    height: 2.25rem;
    padding: 0.25rem;
    border-radius: 999px;
    background: var(--track);
    cursor: pointer;
    transition: background 0.4s ease;
  }

  .switch.dark {
    --track: #1e2447;
    --thumb: #e8ebff;
  }

  .switch:focus-visible {
    outline: 3px solid currentColor;
    outline-offset: 3px;
  }

  .thumb {
    display: grid;
    place-items: center;
    width: 1.75rem;
    height: 1.75rem;
    border-radius: 50%;
    background: var(--thumb);
    transition:
      transform 0.5s cubic-bezier(0.5, 1.6, 0.4, 1),
      background 0.4s ease;
  }

  .dark .thumb {
    transform: translateX(2.25rem);
  }

  .icon {
    grid-area: 1 / 1;
    width: 1.1rem;
    height: 1.1rem;
    clip-path: var(--hide);
    transition:
      clip-path 0.5s ease,
      rotate 0.5s ease;
  }

  .sun {
    color: #b45309;
    rotate: 90deg;
  }

  .moon {
    color: #1e2447;
    rotate: -90deg;
  }

  /* actieve icoon: volle cirkel, rechtgezet */
  .switch:not(.dark) .sun,
  .switch.dark .moon {
    clip-path: var(--show);
    rotate: 0deg;
  }

  /* browsers zonder shape(): gewoon faden */
  @supports not (clip-path: shape(from 0 0, line to 1px 1px)) {
    .icon {
      clip-path: none;
      opacity: 0;
      transition: opacity 0.4s ease, rotate 0.5s ease;
    }
    .switch:not(.dark) .sun,
    .switch.dark .moon {
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .switch,
    .thumb,
    .icon {
      transition-duration: 0s;
    }
  }

  :global(:root[data-theme='dark']) {
    color-scheme: dark;
  }
</style>