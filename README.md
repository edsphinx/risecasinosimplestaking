# Rise Casino Simple Staking

Contrato de staking original de Synthetix - **AUDITADO**

## Contrato

`StakingRewards.sol` - Fork directo del contrato original de Synthetix sin modificaciones en la lógica.

**Fuente**: <https://github.com/Synthetixio/synthetix/blob/master/contracts/StakingRewards.sol>

**Auditoría**: <https://docs.synthetix.io/contracts/source/contracts/stakingrewards>

## Configuración

```bash
# Instalar dependencias
forge install

# Compilar
forge build

# Tests
forge test
```

## Deployment a Rise Testnet

```bash
# Copiar y configurar variables de entorno
cp .env.example .env
# Editar .env con tus valores

# O exportar directamente:
export PRIVATE_KEY="tu_private_key"
export REWARDS_TOKEN="0x..."  # Token de recompensas (ej: CHIP)
export STAKING_TOKEN="0x..."  # Token a stakear (ej: LP tokens)

# Deploy
./deploy.sh
```

## Uso

1. **stake(amount)** - Stakear tokens
2. **withdraw(amount)** - Retirar tokens stakeados
3. **getReward()** - Reclamar recompensas
4. **exit()** - Withdraw + getReward en una transacción

### Admin

1. **notifyRewardAmount(reward)** - Agregar recompensas al pool
2. **setRewardsDuration(duration)** - Cambiar duración del período
3. **recoverERC20(token, amount)** - Recuperar tokens enviados por error
