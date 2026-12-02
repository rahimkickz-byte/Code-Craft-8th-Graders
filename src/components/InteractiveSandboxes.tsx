import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Play,
  Plus,
  RotateCcw,
  StepForward,
  Trash2
} from 'lucide-react';

interface PageSandboxProps {
  pageNumber: number;
}

export function PageSandbox({ pageNumber }: PageSandboxProps) {
  switch (pageNumber) {
    case 1:
      return <BinarySwitchSandbox />;
    case 2:
      return <InputOutputSandbox />;
    case 3:
      return <VariablesTypesSandbox />;
    case 4:
      return <OperatorsLabSandbox />;
    case 5:
      return <ConditionalsFlowSandbox />;
    case 6:
      return <LoopsTrackSandbox />;
    case 7:
      return <ListBackpackSandbox />;
    case 8:
      return <FunctionMachineSandbox />;
    case 9:
      return <BugDetectiveSandbox />;
    case 10:
      return <NumberGuesserSandbox />;
    default:
      return null;
  }
}

/* PAGE 1: Binary Light Switches (8-bit ASCII) */
function BinarySwitchSandbox() {
  const [bits, setBits] = useState<number[]>([0, 1, 0, 0, 0, 0, 0, 1]); // 65 = 'A'
  const weights = [128, 64, 32, 16, 8, 4, 2, 1];
  const decimal = bits.reduce((acc, bit, idx) => acc + bit * weights[idx], 0);
  const asciiChar =
    decimal >= 32 && decimal <= 126
      ? String.fromCharCode(decimal)
      : 'Control / Non-printable';

  const toggleBit = (index: number) => {
    setBits((prev) => prev.map((b, i) => (i === index ? (b === 1 ? 0 : 1) : b)));
  };

  const loadPreset = (char: string) => {
    const code = char.charCodeAt(0);
    const nextBits = weights.map((w) => ((code & w) > 0 ? 1 : 0));
    setBits(nextBits);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Interactive Lab: Binary Light Switches
          </h3>
          <p className="text-sm text-slate-600">
            Click the 8 switches below to turn electrical bits ON (1) or OFF (0) and see how hardware encodes letters.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {['A', 'B', '8', '!'].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => loadPreset(preset)}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              Load &quot;{preset}&quot;
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {bits.map((bit, idx) => (
          <button
            key={weights[idx]}
            type="button"
            onClick={() => toggleBit(idx)}
            className={`flex flex-col items-center justify-center rounded-lg border py-3 px-2 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
              bit === 1
                ? 'border-sky-600 bg-sky-600 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <span className="font-mono text-lg font-semibold tabular-nums">{bit}</span>
            <span
              className={`text-[11px] font-mono tabular-nums mt-0.5 ${
                bit === 1 ? 'text-sky-100' : 'text-slate-500'
              }`}
            >
              {bit === 1 ? 'ON' : 'OFF'} · {weights[idx]}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <div>
          <div className="text-xs font-medium text-slate-500">Binary Code</div>
          <div className="font-mono text-base font-semibold text-slate-900 tabular-nums mt-0.5">
            {bits.join('')}
          </div>
        </div>
        <div>
          <div className="text-xs font-medium text-slate-500">Decimal Value</div>
          <div className="font-mono text-base font-semibold text-slate-900 tabular-nums mt-0.5">
            {decimal}
          </div>
        </div>
        <div>
          <div className="text-xs font-medium text-slate-500">Screen Character</div>
          <div className="font-mono text-base font-semibold text-sky-700 mt-0.5">
            {asciiChar}
          </div>
        </div>
      </div>
    </div>
  );
}

/* PAGE 2: Print, Input & Syntax Simulator */
function InputOutputSandbox() {
  const [commandInput, setCommandInput] = useState('print("Hello, 8th Grade!")');
  const [userTyped, setUserTyped] = useState('Minecraft');
  const [result, setResult] = useState<{ ok: boolean; output: string; explanation: string }>({
    ok: true,
    output: 'Hello, 8th Grade!',
    explanation: 'Valid Python syntax: print() outputs the string inside quotes.'
  });

  const runCode = (code: string) => {
    const trimmed = code.trim();
    if (!trimmed) {
      setResult({
        ok: false,
        output: 'No code entered',
        explanation: 'Type a print(...) or input(...) command to run.'
      });
      return;
    }
    if (trimmed.startsWith('#')) {
      setResult({
        ok: true,
        output: '(No screen output)',
        explanation: 'Lines starting with # are comments—Python skips them completely!'
      });
      return;
    }
    if (/^Print\s*\(/.test(trimmed)) {
      setResult({
        ok: false,
        output: "NameError: name 'Print' is not defined",
        explanation:
          'Syntax rule broken: Python is case-sensitive! Use lowercase print(...), not capital Print.'
      });
      return;
    }
    const printMatch = trimmed.match(/^print\((.*)\)$/);
    if (printMatch) {
      const arg = printMatch[1].trim();
      if (
        (arg.startsWith('"') && arg.endsWith('"') && arg.length >= 2) ||
        (arg.startsWith("'") && arg.endsWith("'") && arg.length >= 2)
      ) {
        setResult({
          ok: true,
          output: arg.slice(1, -1),
          explanation: 'Valid string output: quotation marks tell Python this is literal text.'
        });
        return;
      }
      if (/^-?\d+(\.\d+)?$/.test(arg)) {
        setResult({
          ok: true,
          output: arg,
          explanation: 'Valid number output: numbers do not need quotation marks inside print().'
        });
        return;
      }
      setResult({
        ok: false,
        output: 'SyntaxError: missing quotation marks or invalid value',
        explanation:
          'If you want to print words, wrap them in quotes like print("Hello").'
      });
      return;
    }
    const inputMatch = trimmed.match(/^input\((.*)\)$/);
    if (inputMatch) {
      const promptArg = inputMatch[1].trim().replace(/^["']|["']$/g, '');
      setResult({
        ok: true,
        output: `${promptArg} ${userTyped}`,
        explanation: `input() paused to ask the question, and captured your typed answer "${userTyped}".`
      });
      return;
    }
    setResult({
      ok: false,
      output: 'SyntaxError: check spelling and parentheses ()',
      explanation:
        'Try print("Your text"), print(2026), # a comment, or input("Favorite game? ").'
    });
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Interactive Lab: Syntax &amp; I/O Playground
          </h3>
          <p className="text-sm text-slate-600">
            Test valid Python commands or intentionally break syntax to see how the interpreter reacts.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Valid print()', code: 'print("Hello, 8th Grade!")' },
            { label: 'Capital P Bug', code: 'Print("Hi")' },
            { label: 'Comment (#)', code: '# Python skips this line' },
            { label: 'input() Test', code: 'input("Favorite game? ")' }
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setCommandInput(preset.code);
                runCode(preset.code);
              }}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <label className="block text-xs font-semibold text-slate-700">
            Python Line
            <input
              type="text"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-900 px-3 py-2 font-mono text-sm text-white focus:border-sky-500 focus:outline-none"
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Simulated Keyboard Reply (for input())
            <input
              type="text"
              value={userTyped}
              onChange={(e) => setUserTyped(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
            />
          </label>
          <button
            type="button"
            onClick={() => runCode(commandInput)}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 transition-colors"
          >
            <Play className="h-4 w-4" />
            <span>Run Line</span>
          </button>
        </div>

        <div
          className={`rounded-lg border p-4 ${
            result.ok ? 'border-emerald-200 bg-emerald-50/60' : 'border-red-200 bg-red-50/60'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-semibold mb-2">
            {result.ok ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                <span className="text-emerald-900">Status: Valid Output</span>
              </>
            ) : (
              <>
                <AlertTriangle className="h-4 w-4 text-red-700" />
                <span className="text-red-900">Status: Syntax / Name Error</span>
              </>
            )}
          </div>
          <pre className="rounded bg-slate-900 p-3 font-mono text-xs text-slate-100 whitespace-pre-wrap">
            {result.output}
          </pre>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
            {result.explanation}
          </p>
        </div>
      </div>
    </div>
  );
}

/* PAGE 3: Variables & Type Casting Lab */
function VariablesTypesSandbox() {
  const [rawInput, setRawInput] = useState('13');
  const [castToInt, setCastToInt] = useState(true);

  const parsedNum = Number(rawInput);
  const isWholeNumber = /^-?\d+$/.test(rawInput.trim());

  let outputText = '';
  let statusOk = true;

  if (castToInt) {
    if (isWholeNumber) {
      outputText = `age = ${parsedNum} (int)\nnext_year = ${parsedNum + 1}`;
      statusOk = true;
    } else {
      outputText = `ValueError: invalid literal for int(): "${rawInput}"`;
      statusOk = false;
    }
  } else {
    outputText = `TypeError: can only concatenate str (not "int") to str`;
    statusOk = false;
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="text-base font-semibold text-slate-900">
        Interactive Lab: Memory Lockers &amp; Type Casting
      </h3>
      <p className="text-sm text-slate-600 mt-1 mb-4">
        See how Python stores the 4 data types in memory, and test what happens when you add 1 with or without int() casting.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          { name: 'player_name', value: '"Alex"', type: 'String (str)' },
          { name: 'lives_left', value: '3', type: 'Integer (int)' },
          { name: 'gpa', value: '3.85', type: 'Float (float)' },
          { name: 'is_raining', value: 'False', type: 'Boolean (bool)' }
        ].map((box) => (
          <div key={box.name} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <div className="font-mono text-xs text-slate-500">{box.name} =</div>
            <div className="font-mono text-base font-semibold text-slate-900 mt-1 tabular-nums">
              {box.value}
            </div>
            <div className="text-xs font-medium text-sky-700 mt-1.5">{box.type}</div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
        <div className="flex flex-wrap items-end gap-4">
          <label className="text-xs font-semibold text-slate-700">
            User types into input(&quot;How old are you? &quot;)
            <input
              type="text"
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              className="mt-1.5 block w-44 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm text-slate-900"
            />
          </label>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCastToInt(true)}
              className={`rounded-md px-3 py-2 text-xs font-medium border transition-colors ${
                castToInt
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              Use int(input(...))
            </button>
            <button
              type="button"
              onClick={() => setCastToInt(false)}
              className={`rounded-md px-3 py-2 text-xs font-medium border transition-colors ${
                !castToInt
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              Skip int() (Keep as String)
            </button>
          </div>
        </div>

        <div
          className={`mt-4 rounded-lg border p-3.5 font-mono text-xs whitespace-pre-wrap ${
            statusOk
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : 'border-red-200 bg-red-50 text-red-950'
          }`}
        >
          <div className="font-sans font-semibold mb-1">
            {statusOk ? 'Result: Cast Succeeded' : 'Result: Type Mismatch Error'}
          </div>
          {outputText}
        </div>
      </div>
    </div>
  );
}

/* PAGE 4: Operators Lab */
function OperatorsLabSandbox() {
  const [a, setA] = useState(10);
  const [b, setB] = useState(3);
  const [hasKey, setHasKey] = useState(true);
  const [level, setLevel] = useState(5);

  const canOpenBossDoor = hasKey && level >= 5;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="text-base font-semibold text-slate-900">
        Interactive Lab: Math, Comparison &amp; Logic Explorer
      </h3>
      <p className="text-sm text-slate-600 mt-1 mb-5">
        Adjust the numeric sliders and switches to watch Python calculate Arithmetic, Comparison, and Logical expressions live.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-4">
          <div className="text-xs font-semibold text-slate-700">Arithmetic Inputs</div>
          <label className="block text-xs font-medium text-slate-700">
            Variable a: <span className="font-mono font-semibold tabular-nums">{a}</span>
            <input
              type="range"
              min={1}
              max={20}
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              className="mt-1 w-full accent-sky-600"
            />
          </label>
          <label className="block text-xs font-medium text-slate-700">
            Variable b: <span className="font-mono font-semibold tabular-nums">{b}</span>
            <input
              type="range"
              min={1}
              max={10}
              value={b}
              onChange={(e) => setB(Number(e.target.value))}
              className="mt-1 w-full accent-sky-600"
            />
          </label>

          <div className="grid grid-cols-2 gap-2 font-mono text-xs pt-1">
            <div className="rounded bg-white border border-slate-200 px-3 py-2 tabular-nums">
              a + b = <strong>{a + b}</strong>
            </div>
            <div className="rounded bg-white border border-slate-200 px-3 py-2 tabular-nums">
              a - b = <strong>{a - b}</strong>
            </div>
            <div className="rounded bg-white border border-slate-200 px-3 py-2 tabular-nums">
              a * b = <strong>{a * b}</strong>
            </div>
            <div className="rounded bg-white border border-slate-200 px-3 py-2 tabular-nums">
              a % b (rem) = <strong>{a % b}</strong>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-4">
          <div className="text-xs font-semibold text-slate-700">
            Boss Door Logic: has_key == True and level &gt;= 5
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setHasKey((prev) => !prev)}
              className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                hasKey
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              has_key = {hasKey ? 'True' : 'False'}
            </button>

            <label className="flex-1 min-w-[140px] text-xs font-medium text-slate-700">
              Player level: <span className="font-mono font-semibold tabular-nums">{level}</span>
              <input
                type="range"
                min={1}
                max={10}
                value={level}
                onChange={(e) => setLevel(Number(e.target.value))}
                className="mt-1 w-full accent-sky-600"
              />
            </label>
          </div>

          <div
            className={`rounded-lg border p-3.5 text-sm ${
              canOpenBossDoor
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            <div className="font-mono text-xs mb-1 tabular-nums">
              ({hasKey ? 'True' : 'False'}) and ({level} &gt;= 5 is {level >= 5 ? 'True' : 'False'})
            </div>
            <div className="font-semibold">
              {canOpenBossDoor
                ? 'Output: True — Boss Door Unlocked!'
                : 'Output: False — Boss Door Stays Locked'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* PAGE 5: Conditionals Brain Flowchart */
function ConditionalsFlowSandbox() {
  const [battery, setBattery] = useState(15);

  const branch: 'if' | 'elif' | 'else' =
    battery >= 50 ? 'if' : battery >= 20 ? 'elif' : 'else';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="text-base font-semibold text-slate-900">
        Interactive Lab: Control Flow Decision Tree
      </h3>
      <p className="text-sm text-slate-600 mt-1 mb-4">
        Slide the phone battery level to trace which branch runs and which branches Python skips.
      </p>

      <label className="block text-sm font-medium text-slate-800 mb-4">
        Battery Level: <span className="font-mono font-semibold text-sky-700 tabular-nums">{battery}%</span>
        <input
          type="range"
          min={0}
          max={100}
          value={battery}
          onChange={(e) => setBattery(Number(e.target.value))}
          className="mt-2 w-full accent-sky-600"
        />
      </label>

      <div className="space-y-2.5">
        {[
          {
            key: 'if',
            condition: 'if battery >= 50:',
            message: 'print("Battery is looking good!")',
            activeLabel: 'Matched True — Running this block'
          },
          {
            key: 'elif',
            condition: 'elif battery >= 20:',
            message: 'print("Getting low. Find a charger soon.")',
            activeLabel: 'Matched True — Running fallback block'
          },
          {
            key: 'else',
            condition: 'else:',
            message: 'print("CRITICAL BATTERY! Plug in your phone NOW!")',
            activeLabel: 'All tests above were False — Running else'
          }
        ].map((step) => {
          const isActive = branch === step.key;
          return (
            <div
              key={step.key}
              className={`rounded-lg border p-3.5 transition-colors ${
                isActive
                  ? 'border-sky-600 bg-sky-50'
                  : 'border-slate-200 bg-slate-50/50 opacity-65'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-slate-900">
                  {step.condition}
                </span>
                <span
                  className={`text-xs font-semibold ${
                    isActive ? 'text-sky-800' : 'text-slate-500'
                  }`}
                >
                  {isActive ? step.activeLabel : 'Skipped'}
                </span>
              </div>
              <div className="font-mono text-xs text-slate-700 pl-4 mt-1">{step.message}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* PAGE 6: Loops Track & Infinite Loop Guard */
function LoopsTrackSandbox() {
  const [countdown, setCountdown] = useState(3);
  const [iterations, setIterations] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [injectBug, setInjectBug] = useState(false);
  const [haltedByGuard, setHaltedByGuard] = useState(false);

  const reset = () => {
    setIsPlaying(false);
    setCountdown(3);
    setIterations(0);
    setLogs([]);
    setHaltedByGuard(false);
  };

  const stepOnce = () => {
    if (haltedByGuard) return;
    if (countdown <= 0) {
      setIsPlaying(false);
      if (!logs.includes('Blast off!')) {
        setLogs((prev) => [...prev, 'Blast off!']);
      }
      return;
    }

    const nextIter = iterations + 1;
    if (nextIter > 10) {
      setIsPlaying(false);
      setHaltedByGuard(true);
      setLogs((prev) => [
        ...prev,
        'Infinite Loop Guard: Stopped after 10 laps because countdown stayed 3!'
      ]);
      return;
    }

    setIterations(nextIter);
    setLogs((prev) => [...prev, `Lap ${nextIter}: printed ${countdown}`]);
    if (!injectBug) {
      const nextVal = countdown - 1;
      setCountdown(nextVal);
      if (nextVal === 0) {
        setIsPlaying(false);
        setLogs((prev) => [...prev, 'Blast off!']);
      }
    }
  };

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setTimeout(stepOnce, 450);
    return () => window.clearTimeout(id);
  });

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Interactive Lab: while Loop Stepper &amp; Infinite Loop Guard
          </h3>
          <p className="text-sm text-slate-600">
            Step through the countdown loop or toggle the missing-decrement bug to see why infinite loops freeze apps.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            reset();
            setInjectBug((prev) => !prev);
          }}
          className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
            injectBug
              ? 'border-red-500 bg-red-50 text-red-900'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          {injectBug ? 'Bug Active: Forgot countdown - 1' : 'Inject Infinite Loop Bug'}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 mb-4">
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          disabled={haltedByGuard}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-sky-700 disabled:opacity-50"
        >
          <Play className="h-3.5 w-3.5" />
          <span>{isPlaying ? 'Pause' : 'Play Loop'}</span>
        </button>
        <button
          type="button"
          onClick={stepOnce}
          disabled={isPlaying || haltedByGuard}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
        >
          <StepForward className="h-3.5 w-3.5" />
          <span>Step 1 Lap</span>
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>

        <span className="ml-auto font-mono text-xs text-slate-700 tabular-nums">
          countdown = <strong>{countdown}</strong> · laps = <strong>{iterations}</strong>
        </span>
      </div>

      <div className="rounded-lg bg-slate-900 p-3.5 font-mono text-xs text-slate-100 min-h-[108px] space-y-1">
        {logs.length === 0 ? (
          <div className="text-slate-400">Click Play Loop or Step 1 Lap to trace execution...</div>
        ) : (
          logs.map((entry, i) => (
            <div
              key={`${entry}-${i}`}
              className={entry.startsWith('Infinite Loop') ? 'text-amber-300' : 'text-emerald-300'}
            >
              {entry}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* PAGE 7: Zero-Indexed Backpack List Visualizer */
function ListBackpackSandbox() {
  const [items, setItems] = useState<string[]>(['Notebook', 'Chromebook', 'Pencil', 'Apple']);
  const [newItem, setNewItem] = useState('Water Bottle');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const handleAppend = () => {
    const clean = newItem.trim();
    if (!clean || items.length >= 7) return;
    setItems((prev) => [...prev, clean]);
    setNewItem('');
  };

  const handleRemoveIndex = (idx: number) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
    setSelectedIndex(0);
  };

  const handleReset = () => {
    setItems(['Notebook', 'Chromebook', 'Pencil', 'Apple']);
    setSelectedIndex(0);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Interactive Lab: Zero-Indexed Backpack List
          </h3>
          <p className="text-sm text-slate-600">
            Click any item box to inspect its index, append new items, or remove items to watch indexes shift.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset List</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
        {items.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className={`rounded-lg border p-3 transition-colors ${
              selectedIndex === idx
                ? 'border-sky-600 bg-sky-50'
                : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="font-mono text-xs font-semibold text-sky-700 tabular-nums"
              >
                Index [{idx}]
              </button>
              <button
                type="button"
                aria-label={`Remove ${item}`}
                onClick={() => handleRemoveIndex(idx)}
                className="text-slate-400 hover:text-red-600 transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="w-full text-left font-mono text-sm font-medium text-slate-900 truncate"
            >
              &quot;{item}&quot;
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Item to append..."
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
        />
        <button
          type="button"
          onClick={handleAppend}
          disabled={!newItem.trim() || items.length >= 7}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-sky-700 disabled:opacity-50"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>backpack.append()</span>
        </button>

        <div className="ml-auto font-mono text-xs text-slate-700 tabular-nums">
          len(backpack) = <strong>{items.length}</strong>
          {items[selectedIndex] ? ` · backpack[${selectedIndex}] == "${items[selectedIndex]}"` : ''}
        </div>
      </div>
    </div>
  );
}

/* PAGE 8: Function Machine */
function FunctionMachineSandbox() {
  const [name, setName] = useState('Maya');
  const [grade, setGrade] = useState(8);

  const returnedMessage = `Welcome, ${name.trim() || 'Student'}! Ready for grade ${grade}?`;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="text-base font-semibold text-slate-900">
        Interactive Lab: Function Machine
      </h3>
      <p className="text-sm text-slate-600 mt-1 mb-4">
        Pass different argument values into the parameters (name, grade) to see how one reusable function returns custom answers.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
          <div className="text-xs font-semibold text-slate-700">1. Arguments Passed In</div>
          <label className="block text-xs font-medium text-slate-700">
            name (String)
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900"
            />
          </label>
          <label className="block text-xs font-medium text-slate-700">
            grade (Integer): <span className="font-mono font-semibold tabular-nums">{grade}</span>
            <input
              type="range"
              min={6}
              max={12}
              value={grade}
              onChange={(e) => setGrade(Number(e.target.value))}
              className="mt-1 w-full accent-sky-600"
            />
          </label>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-900 p-4 text-slate-100 flex flex-col justify-center">
          <div className="text-xs font-semibold text-sky-300 mb-2">
            2. Function Call
          </div>
          <code className="font-mono text-xs leading-6">
            greet_student(&quot;{name.trim() || 'Student'}&quot;, {grade})
          </code>
          <p className="text-[11px] text-slate-400 mt-2">
            Inside def, str({grade}) converts the number into text before joining strings.
          </p>
        </div>

        <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 flex flex-col justify-center">
          <div className="text-xs font-semibold text-emerald-900 mb-1.5">
            3. Returned Output
          </div>
          <div className="font-mono text-sm font-medium text-emerald-950">
            &quot;{returnedMessage}&quot;
          </div>
        </div>
      </div>
    </div>
  );
}

/* PAGE 9: Bug Detective Clinic */
function BugDetectiveSandbox() {
  const [fixedBugs, setFixedBugs] = useState<Record<number, boolean>>({});

  const cases = [
    {
      id: 1,
      type: 'Syntax Error',
      buggyCode: 'if score == 10\n    print("Perfect!")',
      question: 'Why does Python refuse to run this if statement?',
      options: ['Missing colon (:) at the end of line 1', 'score needs quotes around 10'],
      correct: 0,
      fixedCode: 'if score == 10:\n    print("Perfect!")'
    },
    {
      id: 2,
      type: 'Runtime Error',
      buggyCode: 'average = total_points / 0',
      question: 'Why does this program start and then crash mid-run?',
      options: ['total_points is spelled in snake_case', 'ZeroDivisionError: dividing by 0 is mathematically impossible'],
      correct: 1,
      fixedCode: 'average = total_points / games_played'
    },
    {
      id: 3,
      type: 'Logic Error',
      buggyCode: 'total = points - bonus',
      question: 'It does not crash, so why is the player score wrong?',
      options: ['Used subtraction (-) instead of addition (+)', 'total needs parentheses'],
      correct: 0,
      fixedCode: 'total = points + bonus'
    }
  ];

  const solvedCount = Object.values(fixedBugs).filter(Boolean).length;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Interactive Lab: Bug Detective Clinic
          </h3>
          <p className="text-sm text-slate-600">
            Diagnose each bug below to repair all 3 error types.
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
          Fixed: {solvedCount} / 3
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {cases.map((bug) => {
          const isFixed = Boolean(fixedBugs[bug.id]);
          return (
            <div
              key={bug.id}
              className={`rounded-lg border p-4 flex flex-col justify-between ${
                isFixed ? 'border-emerald-300 bg-emerald-50/50' : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-slate-900">{bug.type}</span>
                  <span
                    className={`text-xs font-semibold ${
                      isFixed ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {isFixed ? 'Fixed' : 'Needs Fix'}
                  </span>
                </div>
                <pre className="rounded bg-slate-900 p-2.5 font-mono text-xs text-slate-100 whitespace-pre-wrap mb-3">
                  {isFixed ? bug.fixedCode : bug.buggyCode}
                </pre>
                <p className="text-xs font-medium text-slate-800 mb-2">{bug.question}</p>
              </div>

              <div className="space-y-1.5">
                {bug.options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      if (idx === bug.correct) {
                        setFixedBugs((prev) => ({ ...prev, [bug.id]: true }));
                      }
                    }}
                    className={`w-full text-left rounded border px-2.5 py-2 text-xs transition-colors ${
                      isFixed && idx === bug.correct
                        ? 'border-emerald-500 bg-emerald-100 text-emerald-950 font-medium'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* PAGE 10: Playable Number Guessing Game */
function NumberGuesserSandbox() {
  const [secretNumber, setSecretNumber] = useState<number>(() => Math.floor(Math.random() * 10) + 1);
  const [guessesLeft, setGuessesLeft] = useState<number>(3);
  const [guessInput, setGuessInput] = useState<string>('');
  const [history, setHistory] = useState<string[]>([
    'Welcome to Number Guesser! Pick a number between 1 and 10.'
  ]);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');

  const submitGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (gameState !== 'playing') return;

    const num = Number(guessInput);
    if (!Number.isInteger(num) || num < 1 || num > 10) {
      setHistory((prev) => [...prev, 'Please enter a whole number from 1 to 10.']);
      return;
    }

    if (num === secretNumber) {
      setHistory((prev) => [
        ...prev,
        `Enter your guess: ${num}`,
        'BOOM! You guessed it! You win! (break exited the while loop)'
      ]);
      setGameState('won');
      setGuessInput('');
      return;
    }

    const nextGuesses = guessesLeft - 1;
    const hint = num < secretNumber ? 'Too low!' : 'Too high!';
    const nextLogs = [`Enter your guess: ${num}`, hint];

    if (nextGuesses === 0) {
      nextLogs.push(`Game Over! The number was: ${secretNumber}`);
      setGameState('lost');
    } else {
      nextLogs.push(`Guesses remaining: ${nextGuesses}`);
    }

    setGuessesLeft(nextGuesses);
    setHistory((prev) => [...prev, ...nextLogs]);
    setGuessInput('');
  };

  const resetGame = () => {
    setSecretNumber(Math.floor(Math.random() * 10) + 1);
    setGuessesLeft(3);
    setGuessInput('');
    setGameState('playing');
    setHistory(['Welcome to Number Guesser! Pick a number between 1 and 10.']);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Playable Mini-Project: Run the Number Guessing Game
          </h3>
          <p className="text-sm text-slate-600">
            Play the exact Python game shown on this page—powered by random, while, if/elif/else, and break.
          </p>
        </div>

        <button
          type="button"
          onClick={resetGame}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>New Game</span>
        </button>
      </div>

      <div className="rounded-lg bg-slate-900 p-4 font-mono text-xs text-slate-100 space-y-1.5 mb-4 max-h-52 overflow-y-auto">
        {history.map((line, i) => (
          <div
            key={`${line}-${i}`}
            className={
              line.startsWith('BOOM')
                ? 'text-emerald-300 font-semibold'
                : line.startsWith('Game Over')
                ? 'text-red-300 font-semibold'
                : 'text-slate-200'
            }
          >
            {line}
          </div>
        ))}
      </div>

      <form onSubmit={submitGuess} className="flex flex-wrap items-center gap-3">
        <input
          type="number"
          min={1}
          max={10}
          value={guessInput}
          disabled={gameState !== 'playing'}
          onChange={(e) => setGuessInput(e.target.value)}
          placeholder="1–10"
          className="w-28 rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums disabled:bg-slate-100"
        />
        <button
          type="submit"
          disabled={gameState !== 'playing'}
          className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
        >
          Submit Guess
        </button>

        <span className="ml-auto font-mono text-xs text-slate-700 tabular-nums">
          guesses_left = <strong>{guessesLeft}</strong>
        </span>
      </form>
    </div>
  );
}
