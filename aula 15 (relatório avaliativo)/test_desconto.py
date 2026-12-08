import unittest
from desconto import calcular_total

class TestDesconto(unittest.TestCase):

    def test_zero(self):
        self.assertEqual(calcular_total(0), 0)

    def test_menos_de_100(self):
        self.assertAlmostEqual(calcular_total(99.99), 99.99, places=2)

    def test_100(self):
        self.assertEqual(calcular_total(100), 90)

    def test_menos_de_500(self):
        self.assertAlmostEqual(calcular_total(499.99), 449.99, places=2)

    def test_500(self):
        self.assertEqual(calcular_total(500), 400)

    def test_mais_de_500(self):
        self.assertEqual(calcular_total(1000), 800)

    def test_valor_negativo(self):
        with self.assertRaises(ValueError):
            calcular_total(-1)


if __name__ == "__main__":
    unittest.main()