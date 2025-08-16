import React, { useRef, useState, useEffect, useCallback } from "react";
import { VariableSizeGrid as Grid, GridOnScrollProps } from "react-window";
import TableCell from "./TableCell";
import TableHeader from "./TableHeader";
import "../styles/VirtualScrollTable.scss";

const ROWS = 1000;
const COLS = 50;
const FROZEN_LEFT = 2;
const FROZEN_RIGHT = 2;

const COLUMN_WIDTH = 120;
const ROW_HEIGHT = 40;
const HEADER_HEIGHT = 50;

const VirtualScrollTable: React.FC = () => {
  const [gridHeight, setGridHeight] = useState(window.innerHeight - 100);
  const [gridWidth, setGridWidth] = useState(window.innerWidth - 40);

  const leftGridRef = useRef<Grid>(null);
  const mainGridRef = useRef<Grid>(null);
  const rightGridRef = useRef<Grid>(null);
  const headerMainRef = useRef<Grid>(null);

  useEffect(() => {
    const handleResize = () => {
      setGridHeight(window.innerHeight - 100);
      setGridWidth(window.innerWidth - 40);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const onScroll = useCallback(
    ({ scrollTop, scrollLeft }: GridOnScrollProps) => {
      leftGridRef.current?.scrollTo({ scrollTop });
      rightGridRef.current?.scrollTo({ scrollTop });
      headerMainRef.current?.scrollTo({ scrollLeft });
    },
    []
  );

  const getColumnWidth = () => COLUMN_WIDTH;
  const getRowHeight = () => ROW_HEIGHT;

  return (
    <div className="virtual-table-container">
      <TableHeader
        cols={COLS}
        frozenLeft={FROZEN_LEFT}
        frozenRight={FROZEN_RIGHT}
        columnWidth={COLUMN_WIDTH}
        headerHeight={HEADER_HEIGHT}
        gridWidth={gridWidth}
        headerMainRef={headerMainRef}
      />

      <div className="body-row">
        <Grid
          ref={leftGridRef}
          columnCount={FROZEN_LEFT}
          columnWidth={getColumnWidth}
          height={gridHeight - HEADER_HEIGHT}
          rowCount={ROWS}
          rowHeight={getRowHeight}
          width={FROZEN_LEFT * COLUMN_WIDTH}
          overscanRowCount={5}
        >
          {({ columnIndex, rowIndex, style }) => (
            <TableCell
              columnIndex={columnIndex}
              rowIndex={rowIndex + 1}
              style={style}
              frozen
            />
          )}
        </Grid>

        <Grid
          ref={mainGridRef}
          columnCount={COLS - FROZEN_LEFT - FROZEN_RIGHT}
          columnWidth={getColumnWidth}
          height={gridHeight - HEADER_HEIGHT}
          rowCount={ROWS}
          rowHeight={getRowHeight}
          width={gridWidth - (FROZEN_LEFT + FROZEN_RIGHT) * COLUMN_WIDTH}
          onScroll={onScroll}
          overscanRowCount={5}
        >
          {({ columnIndex, rowIndex, style }) => (
            <TableCell
              columnIndex={columnIndex + FROZEN_LEFT}
              rowIndex={rowIndex + 1}
              style={style}
            />
          )}
        </Grid>

        <Grid
          ref={rightGridRef}
          columnCount={FROZEN_RIGHT}
          columnWidth={getColumnWidth}
          height={gridHeight - HEADER_HEIGHT}
          rowCount={ROWS}
          rowHeight={getRowHeight}
          width={FROZEN_RIGHT * COLUMN_WIDTH}
          overscanRowCount={5}
        >
          {({ columnIndex, rowIndex, style }) => (
            <TableCell
              columnIndex={COLS - FROZEN_RIGHT + columnIndex}
              rowIndex={rowIndex + 1}
              style={style}
              frozen
            />
          )}
        </Grid>
      </div>
    </div>
  );
};

export default VirtualScrollTable;
