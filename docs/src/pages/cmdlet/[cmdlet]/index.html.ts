// Stable URL of a cmdlet (cmdlet/<name>/, lowercase) -> generated reference page. The .LINK of the
// module help points here: the group of a page can change between releases, this URL does not.
import type { APIRoute, GetStaticPaths } from 'astro';
import cmdlets from '../../../data/cmdlets.json';
import { redirectPage } from '../../../lib/redirect';

export const getStaticPaths = (() =>
  Object.entries(cmdlets).map(([cmdlet, to]) => ({ params: { cmdlet: cmdlet.toLowerCase() }, props: { to } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => redirectPage(props.to as string);
