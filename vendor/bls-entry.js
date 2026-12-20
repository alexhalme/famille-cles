// Source du paquet vendor/bls.js : la seule verification dont la page a besoin.
// Reconstruction : voir vendor/README.md.
import { bls12_381 as bls } from "@noble/curves/bls12-381.js";

// drand « bls-unchained-g1-rfc9380 » : signature sur G1, cle publique sur G2.
const DST = "BLS_SIG_BLS12381G1_XMD:SHA-256_SSWU_RO_NUL_";

globalThis.FCBLS = {
  /** sig : 48 octets (G1 compresse) ; msg : octets deja haches ; pk : 96 octets (G2 compresse). */
  verifyShort(sig, msg, pk) {
    try { return bls.shortSignatures.verify(sig, bls.shortSignatures.hash(msg, DST), pk) === true; }
    catch (e) { return false; }
  },
};
