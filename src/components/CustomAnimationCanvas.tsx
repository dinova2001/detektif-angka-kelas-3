import { type ReactElement } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  computeCustomStoryResult,
  CUSTOM_THEMES,
  type CustomSceneStage,
  type CustomStoryConfig,
  type CustomThemeKey,
} from '../logic/customAnimationLogic';
import { CustomObjectSvg } from './CustomObjectGraphic';

interface CustomAnimationCanvasProps {
  config: CustomStoryConfig;
  replayKey: number;
  activeStage?: CustomSceneStage | 'all';
}

function renderAdaptiveBlocks(
  value: number,
  fill: string,
  stroke: string,
  startX: number,
  startY: number,
  delayBase: number,
  dropIn: boolean,
  reducedMotion: boolean | null,
  theme: CustomThemeKey,
  customImageUrl?: string
): ReactElement[] {
  const elements: ReactElement[] = [];
  const safeVal = Math.max(0, Math.min(999, Math.round(value)));

  // For small counts <= 12, draw crisp individual items in rows of 6
  if (safeVal <= 12) {
    for (let i = 0; i < safeVal; i++) {
      const col = i % 6;
      const row = Math.floor(i / 6);
      const x = startX + col * 24;
      const y = startY + row * 24;
      elements.push(
        <motion.g
          key={`item-${i}`}
          initial={
            reducedMotion
              ? undefined
              : dropIn
              ? { opacity: 0, y: -16, scale: 0.7 }
              : { opacity: 0, scale: 0.8 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3, delay: delayBase + i * 0.04 }}
        >
          <CustomObjectSvg
            theme={theme}
            customImageUrl={customImageUrl}
            x={x}
            y={y}
            size={20}
            overrideColor={fill}
            overrideStroke={stroke}
          />
        </motion.g>
      );
    }
    return elements;
  }

  // For larger numbers: Hundreds (100), Tens (10), Ones (1)
  const hundreds = Math.floor(safeVal / 100);
  const tens = Math.floor((safeVal % 100) / 10);
  const ones = safeVal % 10;

  let cursorX = startX;

  if (hundreds > 0) {
    // Compact 100 badge stack so up to 999 fits cleanly
    elements.push(
      <motion.g
        key="hundreds-stack"
        initial={reducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, delay: delayBase }}
      >
        <rect
          x={cursorX}
          y={startY}
          width="40"
          height="46"
          rx="7"
          fill={fill}
          stroke={stroke}
          strokeWidth="2"
        />
        <text
          x={cursorX + 20}
          y={startY + 20}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="800"
        >
          100×{hundreds}
        </text>
        <text
          x={cursorX + 20}
          y={startY + 36}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="700"
        >
          ={hundreds * 100}
        </text>
      </motion.g>
    );
    cursorX += 46;
  }

  const maxTenCols = Math.min(tens, 5);
  for (let t = 0; t < maxTenCols; t++) {
    const x = cursorX + t * 24;
    elements.push(
      <motion.g
        key={`ten-${t}`}
        initial={
          reducedMotion
            ? undefined
            : dropIn
            ? { opacity: 0, y: -16 }
            : { opacity: 0, scale: 0.9 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, delay: delayBase + t * 0.08 }}
      >
        <rect
          x={x}
          y={startY}
          width="20"
          height="46"
          rx="5"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.5"
        />
        <rect x={x + 2} y={startY + 2} width="16" height="16" rx="3" fill="#FFFFFF" opacity="0.92" />
        <CustomObjectSvg
          theme={theme}
          customImageUrl={customImageUrl}
          x={x + 3}
          y={startY + 3}
          size={14}
          overrideColor={fill}
          overrideStroke={stroke}
        />
        <text
          x={x + 10}
          y={startY + 36}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="800"
        >
          10
        </text>
      </motion.g>
    );
  }
  if (tens > 5) {
    const extraX = cursorX + 5 * 24;
    elements.push(
      <text
        key="tens-more"
        x={extraX}
        y={startY + 26}
        fill={stroke}
        fontSize="11"
        fontWeight="800"
      >
        +{tens - 5}×10
      </text>
    );
    cursorX = extraX + 38;
  } else {
    cursorX += maxTenCols * 24 + 4;
  }

  if (ones > 0) {
    const maxInlineOnes = Math.min(ones, 4);
    for (let o = 0; o < ones; o++) {
      const col = o % maxInlineOnes;
      const row = Math.floor(o / maxInlineOnes);
      const x = cursorX + col * 14;
      const y = startY + row * 19;
      elements.push(
        <motion.g
          key={`one-${o}`}
          initial={reducedMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, delay: delayBase + 0.3 + o * 0.03 }}
        >
          <CustomObjectSvg
            theme={theme}
            customImageUrl={customImageUrl}
            x={x}
            y={y}
            size={13}
            overrideColor={fill}
            overrideStroke={stroke}
          />
        </motion.g>
      );
    }
  }

  return elements;
}

export function CustomAnimationCanvas({
  config,
  replayKey,
  activeStage = 'all',
}: CustomAnimationCanvasProps) {
  const reducedMotion = useReducedMotion();
  const theme = CUSTOM_THEMES[config.theme];
  const evaluation = computeCustomStoryResult(config);
  const unit = config.unitName.trim() || theme.defaultUnit;

  const showAwal = activeStage === 'all' || activeStage === 'awal' || activeStage === 'kejadian' || activeStage === 'hasil';
  const showKejadian = activeStage === 'all' || activeStage === 'kejadian' || activeStage === 'hasil';
  const showHasil = activeStage === 'all' || activeStage === 'hasil';

  if (!evaluation.valid) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-center">
        <p className="font-bold text-sm text-rose-900">{evaluation.warning}</p>
      </div>
    );
  }

  if (config.operation === '+') {
    return (
      <svg
        key={replayKey}
        viewBox="0 0 480 170"
        className="w-full h-auto max-h-[230px]"
        role="img"
        aria-label={evaluation.generatedStory}
      >
        {showAwal && (
          <g>
            <rect
              x="10"
              y="14"
              width="206"
              height="108"
              rx="14"
              fill="#FFFFFF"
              stroke={activeStage === 'awal' ? '#D97706' : '#CBD5E1'}
              strokeWidth={activeStage === 'awal' ? '3' : '2'}
            />
            <text x="22" y="34" fill="#334155" fontSize="12" fontWeight="800">
              Awal: {config.num1} {unit}
            </text>
            <g>
              {renderAdaptiveBlocks(
                config.num1,
                theme.primaryColor,
                theme.strokeColor,
                22,
                46,
                0.05,
                false,
                reducedMotion,
                config.theme,
                config.customImageUrl
              )}
            </g>
          </g>
        )}

        {showKejadian && (
          <>
            <motion.g
              initial={reducedMotion ? undefined : { scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.4 }}
            >
              <circle cx="240" cy="68" r="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
              <text x="240" y="75" textAnchor="middle" fill="#92400E" fontSize="22" fontWeight="800">
                +
              </text>
            </motion.g>

            <motion.g
              initial={reducedMotion ? undefined : { x: 34, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <rect
                x="264"
                y="14"
                width="206"
                height="108"
                rx="14"
                fill="#FFFBEB"
                stroke={activeStage === 'kejadian' ? '#D97706' : '#F59E0B'}
                strokeWidth={activeStage === 'kejadian' ? '3' : '2'}
              />
              <text x="276" y="34" fill="#92400E" fontSize="12" fontWeight="800">
                Ditambah: {config.num2} {unit}
              </text>
              <g>
                {renderAdaptiveBlocks(
                  config.num2,
                  theme.secondaryColor,
                  theme.secondaryStroke,
                  276,
                  46,
                  0.55,
                  true,
                  reducedMotion,
                  config.theme,
                  config.customImageUrl
                )}
              </g>
            </motion.g>
          </>
        )}

        {showHasil && (
          <motion.g
            initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.95 }}
          >
            <rect
              x="10"
              y="132"
              width="460"
              height="30"
              rx="10"
              fill="#ECFDF5"
              stroke={activeStage === 'hasil' ? '#059669' : '#10B981'}
              strokeWidth={activeStage === 'hasil' ? '2.5' : '1.5'}
            />
            <text x="240" y="151" textAnchor="middle" fill="#065F46" fontSize="13" fontWeight="800">
              {evaluation.equationText} {unit}
            </text>
          </motion.g>
        )}
      </svg>
    );
  }

  if (config.operation === '-') {
    const rem = evaluation.result;
    return (
      <svg
        key={replayKey}
        viewBox="0 0 480 170"
        className="w-full h-auto max-h-[230px]"
        role="img"
        aria-label={evaluation.generatedStory}
      >
        {showAwal && (
          <g>
            <rect
              x="10"
              y="14"
              width="206"
              height="108"
              rx="14"
              fill="#FFFFFF"
              stroke={activeStage === 'awal' ? '#D97706' : '#059669'}
              strokeWidth={activeStage === 'awal' ? '3' : '2'}
            />
            <text x="22" y="34" fill="#065F46" fontSize="12" fontWeight="800">
              Awal {config.num1} → Sisa {config.hideResult ? '?' : rem}
            </text>
            <g>
              {renderAdaptiveBlocks(
                rem,
                '#059669',
                '#047857',
                22,
                46,
                0.05,
                false,
                reducedMotion,
                config.theme,
                config.customImageUrl
              )}
            </g>
          </g>
        )}

        {showKejadian && (
          <>
            <motion.g
              initial={reducedMotion ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.45 }}
            >
              <circle cx="240" cy="68" r="16" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
              <text x="240" y="74" textAnchor="middle" fill="#9F1239" fontSize="22" fontWeight="800">
                −
              </text>
            </motion.g>

            <motion.g
              initial={reducedMotion ? undefined : { x: -34, opacity: 0.3 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.55 }}
            >
              <rect
                x="264"
                y="14"
                width="206"
                height="108"
                rx="14"
                fill="#FFF1F2"
                stroke="#F43F5E"
                strokeWidth={activeStage === 'kejadian' ? '3' : '2'}
                strokeDasharray="5 3"
              />
              <text x="276" y="34" fill="#9F1239" fontSize="12" fontWeight="800">
                Diambil: {config.num2} {unit}
              </text>
              <g>
                {renderAdaptiveBlocks(
                  config.num2,
                  '#E11D48',
                  '#BE123C',
                  276,
                  46,
                  0.6,
                  false,
                  reducedMotion,
                  config.theme,
                  config.customImageUrl
                )}
              </g>
            </motion.g>
          </>
        )}

        {showHasil && (
          <motion.g
            initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.95 }}
          >
            <rect
              x="10"
              y="132"
              width="460"
              height="30"
              rx="10"
              fill="#ECFDF5"
              stroke={activeStage === 'hasil' ? '#059669' : '#10B981'}
              strokeWidth={activeStage === 'hasil' ? '2.5' : '1.5'}
            />
            <text x="240" y="151" textAnchor="middle" fill="#065F46" fontSize="13" fontWeight="800">
              {evaluation.equationText} {unit}
            </text>
          </motion.g>
        )}
      </svg>
    );
  }

  if (config.operation === '×') {
    const groups = Math.max(1, config.num1);
    const perGroup = Math.max(0, config.num2);
    const displayGroups = Math.min(groups, 6);
    const hasExtraGroups = groups > 6;
    const totalSlots = hasExtraGroups ? 7 : displayGroups;
    const boxWidth = Math.floor((460 - (totalSlots - 1) * 8) / totalSlots);

    return (
      <svg
        key={replayKey}
        viewBox="0 0 480 170"
        className="w-full h-auto max-h-[230px]"
        role="img"
        aria-label={evaluation.generatedStory}
      >
        {showAwal &&
          Array.from({ length: displayGroups }).map((_, gIdx) => {
            const bx = 10 + gIdx * (boxWidth + 8);
            const dotsToShow = Math.min(perGroup, 9);
            return (
              <motion.g
                key={gIdx}
                initial={reducedMotion ? undefined : { opacity: 0, scale: 0.85, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.35, delay: gIdx * 0.14 }}
              >
                <rect
                  x={bx}
                  y="14"
                  width={boxWidth}
                  height="108"
                  rx="12"
                  fill="#FFFBEB"
                  stroke={activeStage === 'awal' || activeStage === 'kejadian' ? '#D97706' : '#F59E0B'}
                  strokeWidth="2"
                />
                <text
                  x={bx + boxWidth / 2}
                  y="32"
                  textAnchor="middle"
                  fill="#92400E"
                  fontSize="10"
                  fontWeight="800"
                >
                  Wadah {gIdx + 1}
                </text>
                {showKejadian &&
                  (perGroup <= 9 ? (
                    Array.from({ length: dotsToShow }).map((__, iIdx) => {
                      const cols = perGroup > 4 ? 3 : 2;
                      const col = iIdx % cols;
                      const row = Math.floor(iIdx / cols);
                      const cellW = (boxWidth - 14) / cols;
                      const itemSize = perGroup > 6 ? 12 : 14;
                      const ix = bx + 7 + col * cellW + (cellW - itemSize) / 2;
                      const iy = 42 + row * 17;
                      return (
                        <motion.g
                          key={iIdx}
                          initial={reducedMotion ? undefined : { opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.22, delay: gIdx * 0.14 + iIdx * 0.03 }}
                        >
                          <CustomObjectSvg
                            theme={config.theme}
                            customImageUrl={config.customImageUrl}
                            x={ix}
                            y={iy}
                            size={itemSize}
                          />
                        </motion.g>
                      );
                    })
                  ) : (
                    <g>
                      <CustomObjectSvg
                        theme={config.theme}
                        customImageUrl={config.customImageUrl}
                        x={bx + boxWidth / 2 - 11}
                        y={44}
                        size={22}
                      />
                      <text
                        x={bx + boxWidth / 2}
                        y="86"
                        textAnchor="middle"
                        fill={theme.strokeColor}
                        fontSize="15"
                        fontWeight="800"
                      >
                        ×{perGroup}
                      </text>
                    </g>
                  ))}
                <text
                  x={bx + boxWidth / 2}
                  y="112"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="10"
                  fontWeight="700"
                >
                  isi {perGroup}
                </text>
              </motion.g>
            );
          })}

        {showAwal && hasExtraGroups && (
          <g>
            <rect
              x={10 + displayGroups * (boxWidth + 8)}
              y="14"
              width={boxWidth}
              height="108"
              rx="12"
              fill="#F8FAFC"
              stroke="#94A3B8"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <text
              x={10 + displayGroups * (boxWidth + 8) + boxWidth / 2}
              y="64"
              textAnchor="middle"
              fill="#334155"
              fontSize="13"
              fontWeight="800"
            >
              +{groups - 6}
            </text>
            <text
              x={10 + displayGroups * (boxWidth + 8) + boxWidth / 2}
              y="82"
              textAnchor="middle"
              fill="#64748B"
              fontSize="10"
              fontWeight="700"
            >
              wadah
            </text>
          </g>
        )}

        {showHasil && (
          <motion.g
            initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.9 }}
          >
            <rect
              x="10"
              y="132"
              width="460"
              height="30"
              rx="10"
              fill="#FEF3C7"
              stroke="#D97706"
              strokeWidth="1.5"
            />
            <text x="240" y="151" textAnchor="middle" fill="#78350F" fontSize="13" fontWeight="800">
              {groups} wadah × {perGroup} = {config.hideResult ? '?' : evaluation.result} {unit}
            </text>
          </motion.g>
        )}
      </svg>
    );
  }

  // Division '÷'
  const groups = Math.max(1, config.num2);
  const displayGroups = Math.min(groups, 6);
  const hasExtraGroups = groups > 6;
  const slots = hasExtraGroups ? 7 : displayGroups;
  const boxWidth = Math.floor((460 - (slots - 1) * 8) / slots);
  const perGroup = evaluation.result;

  return (
    <svg
      key={replayKey}
      viewBox="0 0 480 170"
      className="w-full h-auto max-h-[230px]"
      role="img"
      aria-label={evaluation.generatedStory}
    >
      {showAwal && (
        <g>
          <rect x="10" y="10" width="460" height="32" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <text x="240" y="30" textAnchor="middle" fill="#0C4A6E" fontSize="12.5" fontWeight="800">
            Total {config.num1} {unit} dibagi rata kepada {groups} anak
          </text>
        </g>
      )}

      {showKejadian &&
        Array.from({ length: displayGroups }).map((_, gIdx) => {
          const bx = 10 + gIdx * (boxWidth + 8);
          const dotsToShow = Math.min(perGroup, 8);
          return (
            <g key={gIdx}>
              <rect x={bx} y="52" width={boxWidth} height="70" rx="11" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
              <text x={bx + boxWidth / 2} y="68" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="800">
                Anak {gIdx + 1}
              </text>
              {perGroup <= 8 ? (
                Array.from({ length: dotsToShow }).map((__, iIdx) => {
                  const cols = perGroup > 4 ? 3 : 2;
                  const col = iIdx % cols;
                  const row = Math.floor(iIdx / cols);
                  const cellW = (boxWidth - 14) / cols;
                  const itemSize = perGroup > 4 ? 11 : 13;
                  const ix = bx + 7 + col * cellW + (cellW - itemSize) / 2;
                  const iy = 75 + row * 15;
                  return (
                    <motion.g
                      key={iIdx}
                      initial={reducedMotion ? undefined : { opacity: 0, y: -26, scale: 0.4 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.12 + (iIdx * displayGroups + gIdx) * 0.04 }}
                    >
                      <CustomObjectSvg
                        theme={config.theme}
                        customImageUrl={config.customImageUrl}
                        x={ix}
                        y={iy}
                        size={itemSize}
                      />
                    </motion.g>
                  );
                })
              ) : (
                <g>
                  <CustomObjectSvg
                    theme={config.theme}
                    customImageUrl={config.customImageUrl}
                    x={bx + boxWidth / 2 - 10}
                    y={74}
                    size={20}
                  />
                  <text x={bx + boxWidth / 2} y="110" textAnchor="middle" fill={theme.strokeColor} fontSize="14" fontWeight="800">
                    {config.hideResult ? '?' : perGroup}
                  </text>
                </g>
              )}
            </g>
          );
        })}

      {showKejadian && hasExtraGroups && (
        <g>
          <rect
            x={10 + displayGroups * (boxWidth + 8)}
            y="52"
            width={boxWidth}
            height="70"
            rx="11"
            fill="#F8FAFC"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <text
            x={10 + displayGroups * (boxWidth + 8) + boxWidth / 2}
            y="84"
            textAnchor="middle"
            fill="#334155"
            fontSize="12"
            fontWeight="800"
          >
            +{groups - 6}
          </text>
          <text
            x={10 + displayGroups * (boxWidth + 8) + boxWidth / 2}
            y="100"
            textAnchor="middle"
            fill="#64748B"
            fontSize="10"
            fontWeight="700"
          >
            anak
          </text>
        </g>
      )}

      {showHasil && (
        <motion.g
          initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 1.0 }}
        >
          <rect x="10" y="132" width="460" height="30" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <text x="240" y="151" textAnchor="middle" fill="#0C4A6E" fontSize="13" fontWeight="800">
            {evaluation.equationText} {unit} tiap anak
          </text>
        </motion.g>
      )}
    </svg>
  );
}
