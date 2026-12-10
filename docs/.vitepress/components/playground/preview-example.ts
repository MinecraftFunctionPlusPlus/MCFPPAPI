import { minecraftTarget } from "./target";

const title = `Power (${minecraftTarget}): `;
export const PREVIEW_STRUCTURE = `data PlayerStats {
    var hp: int = 20;
    var level: int = 5;
}`;
export const PREVIEW_SOURCE = `func main() {
    const hp = 20;
    const level = 5;
    const power = hp + level * 2;

    #if MC >= ${minecraftTarget}
        /tellraw @a {"text":"${title}\${power}"}
    #else
        /tellraw @a {"text":"Power (1.21): \${power}"}
    #endif
}`;
export const PREVIEW_CHAT = `${title}30`;
export const PREVIEW_OUTPUTS = {
  0: `# O0 Pipeline · Target MC ${minecraftTarget}
data modify storage mcfpp:system stack_frame prepend value {}
data modify storage mcfpp:system stack_frame[0].hp set value 20
data modify storage mcfpp:system stack_frame[0].level set value 5
data modify storage mcfpp:system stack_frame[0].power set value 30
tellraw @a {"text":"${PREVIEW_CHAT}"}
data remove storage mcfpp:system stack_frame[0]`,
  2: `# O2 Pipeline · Target MC ${minecraftTarget}
# Folded: hp(20) + level(5) * 2 = 30
tellraw @a "${PREVIEW_CHAT}"`,
};
