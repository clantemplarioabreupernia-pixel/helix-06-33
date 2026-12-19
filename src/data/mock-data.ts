export const mockAssemblyCode = `section .text
global _start

_start:
    ; System call to write to stdout
    mov rax, 1
    mov rdi, 1
    mov rsi, msg
    mov rdx, len
    syscall

    ; A simple loop
    mov rcx, 5
loop_start:
    ; Some arbitrary operations
    add rax, rcx
    sub rdx, 1
    dec rcx
    jnz loop_start

    ; Potential buffer overflow vulnerability
    lea rdi, [rsp-128]  ; Allocate buffer on stack
    mov rsi, some_data  ; Source data
    mov rcx, 256        ; Copying 256 bytes into a 128-byte buffer
    rep movsb

    ; System call to exit
    mov rax, 60
    xor rdi, rdi
    syscall

section .data
msg db 'Executing Alchemical Decoder...', 0x0a
len equ $ - msg
some_data: times 256 db 0x41
`;

export const mockSSACode = `func _start():
  _start.0:
    rax.0 = 1
    rdi.0 = 1
    rsi.0 = &msg
    rdx.0 = len
    syscall(rax.0, rdi.0, rsi.0, rdx.0)
    rcx.0 = 5
    goto _start.1

  _start.1 (preds: _start.0, _start.2):
    rax.1 = PHI(_start.0: rax.0, _start.2: rax.2)
    rcx.1 = PHI(_start.0: rcx.0, _start.2: rcx.2)
    rdx.1 = PHI(_start.0: ddx.0, _start.2: rdx.2)
    IF (rcx.1 != 0) goto _start.2 else goto _start.3

  _start.2 (preds: _start.1):
    rax.2 = rax.1 + rcx.1
    rdx.2 = rdx.1 - 1
    rcx.2 = rcx.1 - 1
    goto _start.1

  _start.3 (preds: _start.1):
    rdi.1 = rsp.0 - 128
    rsi.1 = &some_data
    rcx.3 = 256  ; Potential issue: rcx.3 > buffer size
    rep_movsb(rdi.1, rsi.1, rcx.3)

  _start.4 (preds: _start.3):
    rax.3 = 60
    rdi.2 = 0
    syscall(rax.3, rdi.2)
`;

export const mockWasmCode = `(module
  (func $add (param $lhs i32) (param $rhs i32) (result i32)
    local.get $lhs
    local.get $rhs
    i32.add)
  (func $start (result i32)
    i32.const 40
    i32.const 2
    call $add)
  (memory 1)
  (export "add" (func $add))
  (export "start" (func $start))
  (export "memory" (memory 0))
)
`;

export const mockWasmSsaCode = `func $add(lhs.0: i32, rhs.0: i32) -> i32:
  block.0:
    result.0 = i32.add(lhs.0, rhs.0)
    return result.0

func $start() -> i32:
  block.0:
    const.0 = 40
    const.1 = 2
    result.1 = call $add(const.0, const.1)
    return result.1
`;

export type MockFunction = {
  name: string;
  vulnerabilityReport: string;
};

export type MockProgram = {
  name: string;
  functions: MockFunction[];
};

export const mockAnalyzedProgram: MockProgram = {
  name: "kernel.elf",
  functions: [
    {
      name: "_start",
      vulnerabilityReport: `
Analysis Area: Stack & Memory Management ('rep movsb')
Result: CERTIFIED.
Description: The 'Quantum Vanish' protocol is detected. Memory allocation is tied to the PartitionAlloc engine modified with entropic overwrite on 'free()'. Standard buffer overflow vectors are neutralized at the hardware abstraction layer. The instruction is sandboxed.
`
    },
    {
      name: "loop_start",
      vulnerabilityReport: `
Analysis Area: Arithmetic Logic Unit ('add rax, rcx')
Result: CERTIFIED.
Description: Integer operations are monitored by the QACO engine. Potential overflows are predictively identified and handled via saturation arithmetic instead of wrap-around. The operation is compliant with the deterministic state requirements of Aether OS.
`
    }
  ]
};

export const mockAnalyzedWasmProgram: MockProgram = {
  name: "module.wasm",
  functions: [
    {
      name: "$add",
      vulnerabilityReport: `
Analysis Area: WASM Integer Arithmetic ('i32.add')
Result: CERTIFIED.
Description: The WebAssembly runtime is sandboxed within the Aether OS virtual environment. All arithmetic operations are subject to the same QACO-enforced saturation rules as native code. Integer overflows are prevented, ensuring predictable and secure execution.
`
    }
  ]
};
