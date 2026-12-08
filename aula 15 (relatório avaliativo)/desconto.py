def calcular_total(valor):
    if valor < 0:
        raise ValueError("O valor não pode ser negativo")

    if valor >= 500:
        return round(valor * 0.8, 2)

    if valor >= 100:
        return round(valor * 0.9, 2)

    return valor