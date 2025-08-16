import React from "react";
import { VariableSizeGrid as Grid } from "react-window";
import TableCell from "./TableCell";

interface HeaderProps {
  cols: number;
  frozenLeft: number;
  frozenRight: number;
  columnWidth: number;
  headerHeight: number;
  gridWidth: number;
  headerMainRef: React.RefObject<Grid> | any;
}

const TableHeader: React.FC<HeaderProps> = ({
  cols,
  frozenLeft,
  frozenRight,
  columnWidth,
  headerHeight,
  gridWidth,
  headerMainRef,
}) => {
  return (
    <div className="header-row">
      <Grid
        columnCount={frozenLeft}
        columnWidth={() => columnWidth}
        height={headerHeight}
        rowCount={1}
        rowHeight={() => headerHeight}
        width={frozenLeft * columnWidth}
      >
        {({ columnIndex, style }) => (
          <TableCell
            columnIndex={columnIndex}
            rowIndex={0}
            style={style}
            frozen
            header
          />
        )}
      </Grid>

      <Grid
        ref={headerMainRef}
        columnCount={cols - frozenLeft - frozenRight}
        columnWidth={() => columnWidth}
        height={headerHeight}
        rowCount={1}
        rowHeight={() => headerHeight}
        width={gridWidth - (frozenLeft + frozenRight) * columnWidth}
      >
        {({ columnIndex, style }) => (
          <TableCell
            columnIndex={columnIndex + frozenLeft}
            rowIndex={0}
            style={style}
            header
          />
        )}
      </Grid>

      <Grid
        columnCount={frozenRight}
        columnWidth={() => columnWidth}
        height={headerHeight}
        rowCount={1}
        rowHeight={() => headerHeight}
        width={frozenRight * columnWidth}
      >
        {({ columnIndex, style }) => (
          <TableCell
            columnIndex={cols - frozenRight + columnIndex}
            rowIndex={0}
            style={style}
            frozen
            header
          />
        )}
      </Grid>
    </div>
  );
};

export default TableHeader;
