const test = require("node:test");
const assert = require("node:assert");
const { brCode, crc16 } = require("../pix.js");

// O código que o João passou (R$ 110,00) — o mesmo do scripts/pix.py do cobranca-shapeone.
const CODIGO = "00020101021126700014br.gov.bcb.pix0114+55379990826070230Pagamento mensalidade ShapeOne"
  + "5204000053039865406110.005802BR5918JOAO F S LAMOUNIER6007CAMACHO62070503***630442B4";

test("reproduz o código do João", () => assert.strictEqual(brCode("110.00"), CODIGO));

test("outro valor tem CRC válido", () => {
  const c = brCode("89.90");
  assert.ok(c.includes("540589.90"));
  assert.strictEqual(crc16(c.slice(0, -4)), c.slice(-4));
});
