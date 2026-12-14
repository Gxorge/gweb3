<script lang="ts">
    import { page } from '$app/state';

    interface Props {
        /**
         * Section index pages. On any page underneath one of these
         * (e.g. "/projects/foo" for "/projects") the link goes back to the section
         * instead of home.
         */
        sections?: string[];
        /** Link colour class: gweb-link-grey, gweb-link-black or gweb-link-white. */
        linkClass?: string;
    }

    let { sections = [], linkClass = "gweb-link-grey" }: Props = $props();

    const path = $derived(page.url.pathname);
    const section = $derived(sections.find((s) => path.startsWith(s.replace(/\/$/, "") + "/")));
</script>

{#if section}
    <nav>
        <p class={linkClass}><a href={section}>&lt back</a></p>
    </nav>
{:else if path != "/"}
    <nav>
        <p class={linkClass}><a href="/">&lt home</a></p>
    </nav>
{/if}

<style lang="scss">
    p {
        font-size: 15px;
    }
</style>
