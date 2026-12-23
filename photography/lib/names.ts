/**
 * A first name to greet someone by, or '' when it is not clear. Couples and titles get none,
 * so nobody is left out or called "The". Only letters pass, so nothing typed into the form can hide in it.
 */
export function firstName(name: string) {
  const first = name.trim().split(/\s+/)[0] ?? '';
  const unsure = /[&+]|\sand\s/i.test(name) || /^(the|mr|mrs|ms|miss|mx|dr)$/i.test(first);
  return !unsure && /^[\p{L}\p{M}'’-]{2,20}$/u.test(first) ? first[0].toUpperCase() + first.slice(1) : '';
}
